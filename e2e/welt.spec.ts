/** Gedankenwelt mit Kacheln, Unterlisten, Anheften, Notizen mit Namen und Papierkorb. */
import { EINGANG, expect, notizFeld, notizTexte, schreibeInEingang, test, tippe } from './hilfen';

test('neue Liste und Unterliste anlegen, Kacheln und Pfad', async ({ page }) => {
  await page.goto('/#/welt');
  await page.getByRole('button', { name: 'Liste' }).click();
  const dialog = page.getByRole('dialog', { name: 'Neue Liste' });
  await expect(dialog.getByRole('button', { name: 'Anlegen' })).toBeDisabled();
  await dialog.getByRole('textbox', { name: 'Name der Liste' }).fill('Reisen');
  await dialog.getByRole('button', { name: 'Anlegen' }).click();
  await expect(page.getByRole('heading', { name: 'Reisen', level: 1 })).toBeVisible();

  await page.getByRole('textbox', { name: 'Neue Notiz' }).click();
  await tippe(page, 'Zug nach Rom');
  await page.getByRole('button', { name: 'Liste bearbeiten' }).click();
  await page.getByRole('button', { name: 'Unterliste anlegen' }).click();
  await page.getByRole('textbox', { name: 'Name der Unterliste' }).fill('Italien');
  await page.getByRole('dialog').getByRole('button', { name: 'Anlegen' }).click();
  await expect(page.getByRole('heading', { name: 'Italien', level: 1 })).toBeVisible();
  const pfad = page.getByRole('navigation', { name: 'Pfad' });
  await expect(pfad.getByRole('link', { name: 'Reisen' })).toBeVisible();
  await pfad.getByRole('link', { name: 'Reisen' }).click();
  await expect(page.getByRole('link', { name: /Italien/ })).toBeVisible();

  await page.goto('/#/welt');
  await expect(page.getByRole('link', { name: /^Reisen 1 Notiz\b/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /^Eingang 0 Notizen/ })).toBeVisible();
});

test('Liste anheften', async ({ page }) => {
  await page.goto(EINGANG);
  await page.getByRole('button', { name: 'Liste bearbeiten' }).click();
  await page.getByRole('button', { name: 'Anheften' }).click();
  await page.goto('/#/welt');
  const angeheftet = page.locator('section').filter({ hasText: 'Angeheftet' });
  await expect(angeheftet.getByRole('link', { name: /Eingang/ })).toBeVisible();
});

test('Notiz mit Namen: zugeklappt, aufklappen, wieder zuklappen', async ({ page }) => {
  await schreibeInEingang(page, 'Rezept Pesto\nBasilikum, Pinienkerne, Parmesan\n\nKurz');
  const name = page.getByRole('button', { name: /^Rezept Pesto/ });
  await expect(name).toBeVisible();
  await expect(page.getByText('Basilikum, Pinienkerne, Parmesan')).toBeHidden();
  await page.getByRole('button', { name: 'Aufklappen' }).click();
  await expect.poll(() => notizTexte(page)).toContain('Rezept Pesto\nBasilikum, Pinienkerne, Parmesan');
  await page.getByRole('button', { name: 'Zuklappen' }).click();
  await expect(name).toBeVisible();
  // Einzeilige Notizen haben keinen Pfeil.
  await expect(page.getByRole('button', { name: 'Aufklappen' })).toHaveCount(1);

  // Von Hand aufgeklappt bleibt aufgeklappt, auch nach Neuladen; zugeklappt bleibt zu.
  await page.getByRole('button', { name: 'Aufklappen' }).click();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Zuklappen' })).toBeVisible();
  await expect.poll(() => notizTexte(page)).toContain('Rezept Pesto\nBasilikum, Pinienkerne, Parmesan');
  await page.getByRole('button', { name: 'Zuklappen' }).click();
  await page.reload();
  await expect(name).toBeVisible();
});

test('Papierkorb: löschen, wiederherstellen, leeren', async ({ page }) => {
  await schreibeInEingang(page, 'Wird gerettet\n\nKommt weg');
  await expect.poll(() => notizTexte(page)).toHaveLength(2);
  // Die Knöpfe einer Notiz sind erst bedienbar (am Handy: sichtbar), wenn der Cursor in ihr steht.
  for (const n of [1, 0]) {
    await notizFeld(page, n).click();
    await page.locator('.notiz').nth(n).getByRole('button', { name: 'In den Papierkorb' }).click();
    // Erst nach der Rückfrage kommt die Notiz weg; „Abbrechen“ lässt sie stehen.
    const frage = page.getByRole('dialog', { name: 'In den Papierkorb?' });
    if (n === 1) {
      await frage.getByRole('button', { name: 'Abbrechen' }).click();
      await expect(frage).toBeHidden();
      await expect.poll(() => notizTexte(page)).toHaveLength(2);
      await notizFeld(page, n).click();
      await page.locator('.notiz').nth(n).getByRole('button', { name: 'In den Papierkorb' }).click();
    }
    await frage.getByRole('button', { name: 'In den Papierkorb' }).click();
  }
  await expect.poll(() => notizTexte(page)).toHaveLength(0);

  await page.goto('/#/papierkorb');
  const zeile = page.locator('.korbzeile').filter({ hasText: 'Wird gerettet' });
  await expect(zeile).toContainText('Eingang · noch 30 Tage');
  await zeile.getByRole('button', { name: 'Wiederherstellen' }).click();
  await expect(zeile).toBeHidden();

  await page.getByRole('button', { name: 'Leeren' }).click();
  await page.getByRole('dialog').getByRole('button', { name: /Leeren|Endgültig/ }).click();
  await expect(page.getByText(/Kommt weg/)).toBeHidden();

  await page.goto(EINGANG);
  await expect.poll(() => notizTexte(page)).toEqual(['Wird gerettet']);
});

test('Notiz in eine andere Liste verschieben', async ({ page }) => {
  await page.goto('/#/welt');
  await page.getByRole('button', { name: 'Liste' }).click();
  await page.getByRole('textbox', { name: 'Name der Liste' }).fill('Reisen');
  await page.getByRole('dialog').getByRole('button', { name: 'Anlegen' }).click();
  await expect(page.getByRole('heading', { name: 'Reisen', level: 1 })).toBeVisible();

  await schreibeInEingang(page, 'Gehört zu Reisen');
  await page.getByRole('button', { name: 'Verschieben nach …' }).click();
  const dialog = page.getByRole('dialog', { name: 'Notiz verschieben nach …' });
  await dialog.getByRole('textbox', { name: 'Liste suchen …' }).fill('Rei');
  await dialog.getByRole('button', { name: /Reisen/ }).click();
  await expect(dialog).toBeHidden();
  await expect.poll(() => notizTexte(page)).toEqual([]);

  await page.goto('/#/welt');
  await page.getByRole('link', { name: /^Reisen/ }).click();
  await expect.poll(() => notizTexte(page)).toEqual(['Gehört zu Reisen']);
});
