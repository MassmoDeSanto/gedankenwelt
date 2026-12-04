/**
 * Aufgaben (README Abschnitt 16): Eingabe-Blatt auf Startseite und im Dashboard, Ändern und Löschen,
 * Wiederholung, Filter-Chips nach Dringlichkeit und Liste. To-dos stehen nicht in der Gedankenwelt.
 */
import type { Page } from '@playwright/test';
import { datumIn, expect, ladeNeu, notizTexte, schreibeInEingang, test } from './hilfen';

/** Legt über „Neu“ auf der aktuellen Seite ein To-do an. */
async function legeAn(
  page: Page,
  text: string,
  { datum, prio, liste }: { datum?: string; prio?: string; liste?: string } = {},
) {
  await page.getByRole('button', { name: 'Neu' }).click();
  const blatt = page.getByRole('dialog', { name: 'Neues To-do' });
  await blatt.getByRole('textbox', { name: 'Was ist zu tun?' }).fill(text);
  if (datum) await blatt.getByLabel('Datum', { exact: true }).fill(datum);
  if (prio) await blatt.getByRole('button', { name: prio, exact: true }).click();
  if (liste) await blatt.getByRole('combobox', { name: 'Liste' }).selectOption({ label: liste });
  await blatt.getByRole('button', { name: 'Anlegen' }).click();
  await expect(blatt).toBeHidden();
}

/** Die Kachel eines To-dos (Startseite oder Dashboard). */
function kachel(page: Page, text: string) {
  return page.locator('.aufgabenkachel').filter({ hasText: text });
}

test('„[ ] “ in der Gedankenwelt wird zur Aufgabe und wandert zu den Aufgaben', async ({ page }) => {
  await schreibeInEingang(page, '[ ] Koffer packen');
  // Solange der Cursor drin ist, bleibt sie stehen – erst beim Verlassen verschwindet sie.
  await expect.poll(() => notizTexte(page)).toEqual(['Koffer packen']);
  await page.locator('body').click({ position: { x: 1, y: 1 } });
  await expect(page.getByRole('status').filter({ hasText: 'Liegt jetzt bei den Aufgaben' })).toBeVisible();
  await expect.poll(() => notizTexte(page)).toEqual([]);
  await ladeNeu(page);
  await expect.poll(() => notizTexte(page)).toEqual([]);
  await expect(page.getByRole('button', { name: 'Zur Aufgabe machen' })).toHaveCount(0);

  await page.goto('/#/aufgaben');
  await expect(kachel(page, 'Koffer packen')).toBeVisible();
});

test('Neues To-do im Blatt: Fälligkeit und Priorität, Stand fehlt beim Anlegen', async ({ page }) => {
  await page.goto('/#/');
  await page.getByRole('button', { name: 'Neu' }).click();
  const blatt = page.getByRole('dialog', { name: 'Neues To-do' });
  await expect(blatt.getByRole('group', { name: 'Stand' })).toHaveCount(0);
  // Ohne Text wird nichts angelegt.
  await blatt.getByRole('button', { name: 'Anlegen' }).click();
  await expect(blatt.getByText('Schreib zuerst, was zu tun ist.')).toBeVisible();

  await blatt.getByRole('textbox', { name: 'Was ist zu tun?' }).fill('Zahnarzt anrufen #gesundheit');
  await blatt.getByRole('button', { name: 'Morgen' }).click();
  await expect(blatt.getByRole('button', { name: 'Morgen' })).toHaveAttribute('aria-pressed', 'true');
  await blatt.getByRole('button', { name: 'hoch', exact: true }).click();
  // Enter legt an.
  await blatt.getByRole('textbox', { name: 'Was ist zu tun?' }).press('Enter');
  await expect(blatt).toBeHidden();

  const k = kachel(page, 'Zahnarzt anrufen');
  await expect(k).toContainText('morgen');
  await expect(k).toContainText('hoch');
  await expect(k).toContainText('Eingang');
  await ladeNeu(page);
  await expect(kachel(page, 'Zahnarzt anrufen')).toContainText('hoch');

  // Die Suche findet das To-do und öffnet das Blatt.
  await page.getByRole('searchbox', { name: 'Notizen durchsuchen' }).fill('Zahnarzt');
  await page.getByRole('link', { name: /Zahnarzt anrufen/ }).click();
  await expect(page.getByRole('dialog', { name: 'To-do ändern' })).toBeVisible();
});

test('To-do ändern: Text, Stand, Liste; Löschen mit Rückfrage', async ({ page }) => {
  await page.goto('/#/');
  await legeAn(page, 'Steuer machen');
  await kachel(page, 'Steuer machen').getByRole('button', { name: 'Steuer machen' }).click();
  const blatt = page.getByRole('dialog', { name: 'To-do ändern' });
  await blatt.getByRole('textbox', { name: 'Was ist zu tun?' }).fill('Steuer abgeben');
  await blatt.getByRole('button', { name: 'in Arbeit' }).click();
  await blatt.getByRole('button', { name: 'Speichern' }).click();
  await expect(kachel(page, 'Steuer abgeben')).toContainText('in Arbeit');

  // Abbrechen verwirft Änderungen.
  await kachel(page, 'Steuer abgeben').getByRole('button', { name: 'Steuer abgeben' }).click();
  await blatt.getByRole('textbox', { name: 'Was ist zu tun?' }).fill('Etwas anderes');
  await blatt.getByRole('button', { name: 'Abbrechen' }).click();
  await expect(kachel(page, 'Steuer abgeben')).toBeVisible();

  await kachel(page, 'Steuer abgeben').getByRole('button', { name: 'Steuer abgeben' }).click();
  await blatt.getByRole('button', { name: 'Löschen' }).click();
  const frage = page.getByRole('dialog', { name: 'In den Papierkorb?' });
  await frage.getByRole('button', { name: 'In den Papierkorb' }).click();
  await expect(kachel(page, 'Steuer abgeben')).toHaveCount(0);
  await expect(page.getByText('nichts offen')).toBeVisible();
});

test('Datum und Uhrzeit lassen sich mit „×“ wieder leeren', async ({ page }) => {
  // Am iPhone springt „Zurücksetzen“ im Datumsrad nur auf den alten Wert zurück – darum das „×“.
  await page.goto('/#/');
  const tag = await datumIn(page, 3);
  await legeAn(page, 'Zahnarzt anrufen', { datum: tag });
  await kachel(page, 'Zahnarzt anrufen').getByRole('button', { name: 'Zahnarzt anrufen' }).click();
  const blatt = page.getByRole('dialog', { name: 'To-do ändern' });
  const datum = blatt.getByLabel('Datum', { exact: true });
  const uhrzeit = blatt.getByLabel('Uhrzeit', { exact: true });
  await expect(datum).toHaveValue(tag);
  await uhrzeit.fill('09:30');

  await blatt.getByRole('button', { name: 'Uhrzeit entfernen' }).click();
  await expect(uhrzeit).toHaveValue('');
  await expect(datum).toHaveValue(tag);
  await expect(blatt.getByRole('button', { name: 'Uhrzeit entfernen' })).toHaveCount(0);

  // Datum entfernen nimmt die Uhrzeit mit.
  await uhrzeit.fill('10:00');
  await blatt.getByRole('button', { name: 'Datum entfernen' }).click();
  await expect(datum).toHaveValue('');
  await expect(uhrzeit).toHaveValue('');
  await expect(uhrzeit).toBeDisabled();
  await blatt.getByRole('button', { name: 'Speichern' }).click();

  await kachel(page, 'Zahnarzt anrufen').getByRole('button', { name: 'Zahnarzt anrufen' }).click();
  await expect(blatt.getByLabel('Datum', { exact: true })).toHaveValue('');
});

test('tägliche Wiederholung: Abhaken schiebt auf morgen, Rückgängig zurück', async ({ page }) => {
  await page.goto('/#/');
  await page.getByRole('button', { name: 'Neu' }).click();
  const blatt = page.getByRole('dialog', { name: 'Neues To-do' });
  await blatt.getByRole('textbox', { name: 'Was ist zu tun?' }).fill('Blumen gießen');
  // Wiederholung ohne Datum setzt heute.
  await blatt.getByRole('combobox', { name: 'Wiederholung' }).selectOption({ label: 'Täglich' });
  await expect(blatt.getByRole('button', { name: 'Heute' })).toHaveAttribute('aria-pressed', 'true');
  await blatt.getByRole('button', { name: 'Anlegen' }).click();

  const k = kachel(page, 'Blumen gießen');
  await expect(k).toContainText('heute');
  await k.getByRole('checkbox', { name: 'Abhaken' }).click();
  await expect(k).toContainText('morgen');
  const meldung = page.getByRole('status').filter({ hasText: 'Nächstes Mal' });
  await expect(meldung).toBeVisible();
  await meldung.getByRole('button', { name: 'Rückgängig' }).click();
  await expect(k).toContainText('heute');
});

test('Dashboard: Neu, Filter-Chips nach Dringlichkeit und nach Liste', async ({ page }) => {
  // Eine zweite Liste anlegen
  await page.goto('/#/welt');
  await page.getByRole('button', { name: 'Liste' }).click();
  await page.getByRole('dialog', { name: 'Neue Liste' }).getByRole('textbox', { name: 'Name der Liste' }).fill('Arbeit');
  await page.getByRole('dialog', { name: 'Neue Liste' }).getByRole('button', { name: 'Anlegen' }).click();
  await expect(page.getByRole('heading', { name: 'Arbeit', level: 1 })).toBeVisible();

  await page.goto('/#/aufgaben');
  await legeAn(page, 'Steuer machen', { datum: await datumIn(page, -5), prio: 'hoch' });
  await legeAn(page, 'Bericht schreiben', { liste: 'Arbeit' });
  await legeAn(page, 'Irgendwann');

  const chips = page.getByRole('navigation', { name: 'Aufgaben filtern' });
  await expect(chips.getByRole('link', { name: 'Alle 3' })).toBeVisible();
  await expect(chips.getByRole('link', { name: 'Überfällig 1' })).toBeVisible();
  await expect(chips.getByRole('link', { name: 'Hoch 1' })).toBeVisible();
  await expect(page.getByText('seit 5 Tagen')).toBeVisible();

  await chips.getByRole('link', { name: 'Überfällig 1' }).click();
  await expect(page).toHaveURL(/#\/aufgaben\/ueberfaellig$/);
  await expect(kachel(page, 'Steuer machen')).toBeVisible();
  await expect(kachel(page, 'Irgendwann')).toHaveCount(0);
  await chips.getByRole('link', { name: 'Alle 3' }).click();

  // Nach Liste filtern; „Neu“ schlägt dann diese Liste vor.
  const listen = page.getByRole('navigation', { name: 'Nach Liste filtern' });
  await listen.getByRole('button', { name: 'Arbeit 1' }).click();
  await expect(kachel(page, 'Bericht schreiben')).toBeVisible();
  await expect(kachel(page, 'Steuer machen')).toHaveCount(0);
  await legeAn(page, 'Folien bauen');
  await expect(kachel(page, 'Folien bauen')).toContainText('Arbeit');
  await listen.getByRole('button', { name: 'Arbeit 2' }).click();
  await expect(chips.getByRole('link', { name: 'Alle 4' })).toBeVisible();

  // Abhaken direkt in der Übersicht
  await kachel(page, 'Irgendwann').getByRole('checkbox', { name: 'Abhaken' }).click();
  await expect(chips.getByRole('link', { name: 'Alle 3' })).toBeVisible();

  // Startseite: Zähler; in der Gedankenwelt stehen keine To-dos
  await page.goto('/#/');
  await expect(page.getByRole('link', { name: '1 überfällig' })).toBeVisible();
  await expect(page.getByRole('link', { name: '3 offen' })).toBeVisible();
  await page.goto('/#/welt');
  await expect(page.getByRole('link', { name: /^Arbeit 0 Notizen/ })).toBeVisible();
});
