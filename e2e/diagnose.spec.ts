/** Einstellungen → Diagnose: Bericht kopieren, ohne Notizinhalt (PHASE-6.md, Abschnitt 6). */
import { expect, gehe, notizTexte, schreibeInEingang, test } from './hilfen';

test('Diagnose-Bericht wird kopiert und enthält keine Notizen', async ({ page, context }, testInfo) => {
  // Die Zwischenablage lässt sich nur in Chromium im Test freigeben und auslesen.
  test.skip(testInfo.project.name !== 'desktop', 'Zwischenablage nur in Chromium prüfbar');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);

  await schreibeInEingang(page, 'Geheimes Kuchenrezept #privat');
  await expect.poll(() => notizTexte(page)).toEqual(['Geheimes Kuchenrezept #privat']);

  await gehe(page, '#/einstellungen');
  const knopf = page.getByRole('button', { name: 'Bericht kopieren' });
  await knopf.click();
  await expect(page.getByText('Bericht kopiert. Du kannst ihn jetzt in den Chat einfügen.')).toBeVisible();
  await expect(knopf).toBeFocused();

  const bericht = await page.evaluate(() => navigator.clipboard.readText());
  expect(bericht).toContain('Gedankenwelt – Diagnose-Bericht');
  expect(bericht).toContain('1 Notiz (davon 0 Aufgaben)');
  expect(bericht).toContain('Testbetrieb: Drive simuliert');
  expect(bericht).not.toContain('Kuchenrezept');
  expect(bericht).not.toContain('privat');
  // Der Bericht steht zusätzlich zum Nachlesen auf der Seite.
  await expect(page.getByLabel('Diagnose-Bericht')).toContainText('Diagnose-Bericht');
});
