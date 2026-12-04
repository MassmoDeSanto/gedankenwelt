import { describe, expect, it } from 'vitest';
import { baueBericht, bereinige, type DiagnoseDaten } from './diagnose';

// Alles hier ist erfunden.
const GEHEIM = ['Reise – Geld', 'Geheimer Plan', 'max.muster@example.org', 'ya29.a0AfB_geheim', 'abc123token', 'Urlaub 2027'];

function daten(teil: Partial<DiagnoseDaten> = {}): DiagnoseDaten {
  return {
    jetzt: Date.UTC(2026, 11, 4, 15, 30),
    app: { stand: '2026-12-04 14:00 UTC · abc1234', modus: 'veröffentlicht' },
    geraet: {
      browser: 'Mozilla/5.0 (X11; Linux x86_64) Chrome/140.0',
      installiert: true,
      online: true,
      offlineBereit: true,
      sprache: 'de-DE',
      zeitzone: 'Europe/Berlin',
    },
    speicher: { dauerhaft: true, belegtBytes: 2_500_000, freiBytes: 900_000_000 },
    bestand: { notizen: 120, listen: 9, aufgaben: 14, papierkorb: 1, tagebuchtage: 5 },
    anmeldung: { status: 'angemeldet', kontoBekannt: true, gueltigBis: Date.UTC(2026, 11, 4, 16, 0), drive: true, kalender: false },
    abgleich: {
      zustand: 'fehler',
      meldung: 'Der Abgleich hat nicht geklappt: Die Datei „Reise – Geld.md“ fehlt. Deine Daten auf diesem Gerät sind sicher.',
      letzterAbgleich: Date.UTC(2026, 11, 4, 15, 0),
      warteschlange: 3,
      kalenderHinweis: 'Kalender antwortet mit 403 für "Geheimer Plan"',
      driveHinweis: true,
      erinnerungen: false,
      testbetrieb: false,
      kalenderSimuliert: false,
    },
    selbsttests: { kalender: null, drive: { zeit: Date.UTC(2026, 11, 4, 15, 10), ok: false, schritt: 'Drive-Zugriff prüfen' } },
    fehler: [
      { zeit: Date.UTC(2026, 11, 4, 15, 20), quelle: 'Speichern', text: 'QuotaExceededError: „Urlaub 2027“ konnte nicht gespeichert werden' },
      { zeit: Date.UTC(2026, 11, 4, 15, 25), quelle: 'Abgleich', text: 'Authorization: Bearer abc123token abgelehnt' },
    ],
    protokoll: [{ zeit: Date.UTC(2026, 11, 4, 15, 1), text: 'Angemeldet als max.muster@example.org (Schlüssel ya29.a0AfB_geheim)' }],
    ...teil,
  };
}

describe('bereinige', () => {
  it('entfernt E-Mail-Adressen und Zugangsschlüssel', () => {
    expect(bereinige('Angemeldet als max.muster@example.org')).toBe('Angemeldet als [E-Mail]');
    expect(bereinige('Token ya29.a0AfB_x-y.z ungültig')).toBe('Token [Schlüssel] ungültig');
    expect(bereinige('Bearer abc.def abgelehnt')).toBe('Bearer [Schlüssel] abgelehnt');
    expect(bereinige('#access_token=xyz&expires_in=3599')).toBe('#access_token=[entfernt]&expires_in=3599');
  });

  it('entfernt Text in Anführungszeichen (Listen-, Datei- und Notiznamen)', () => {
    expect(bereinige('Die Datei „Reise – Geld.md“ ist kaputt')).toBe('Die Datei „…“ ist kaputt');
    expect(bereinige('Liste "Geheimer Plan" fehlt')).toBe('Liste "…" fehlt');
    expect(bereinige('Notiz “Urlaub” und »Plan« und ‚x‘')).toBe('Notiz “…” und »…« und ‚…‘');
  });

  it('entfernt Pfade zu Markdown-Dateien ohne Anführungszeichen', () => {
    expect(bereinige('Drive: Datei Reise/Geld.md gibt es nicht.')).toBe('Drive: Datei [Datei].md gibt es nicht.');
  });

  it('lässt technische Angaben stehen und kürzt sehr lange Texte', () => {
    expect(bereinige('Drive antwortet mit 403 (Zugriff verweigert).')).toBe('Drive antwortet mit 403 (Zugriff verweigert).');
    const lang = bereinige('x '.repeat(400));
    expect(lang.length).toBe(300);
    expect(lang.endsWith('…')).toBe(true);
  });
});

describe('baueBericht', () => {
  it('enthält die technischen Angaben', () => {
    const bericht = baueBericht(daten());
    expect(bericht).toContain('Stand: 2026-12-04 14:00 UTC · abc1234 (veröffentlicht)');
    expect(bericht).toContain('Als App installiert: ja');
    expect(bericht).toContain('Belegt: 2.5 MB, frei: 900.0 MB');
    expect(bericht).toContain('120 Notizen (davon 14 Aufgaben), 9 Listen, 5 Tagebuchtage, 1 Eintrag im Papierkorb');
    expect(bericht).toContain('Status: angemeldet');
    expect(bericht).toContain('Zugangsschlüssel gültig bis: 2026-12-04 16:00:00 UTC');
    expect(bericht).toContain('Berechtigung Drive: ja, Kalender: nein');
    expect(bericht).toContain('Zustand: fehler');
    expect(bericht).toContain('Warteschlange (noch nicht hochgeladen): 3');
    expect(bericht).toContain('Beschädigte Dateien in Drive gemeldet: ja');
    expect(bericht).toContain('Drive-Zugriff: fehlgeschlagen (Schritt: Drive-Zugriff prüfen), 2026-12-04 15:10:00 UTC');
    expect(bericht).toContain('Kalender: noch nie gelaufen');
    expect(bericht).toContain('Letzte Fehlermeldungen (2)');
    expect(bericht).toContain('Speichern: QuotaExceededError: „…“ konnte nicht gespeichert werden');
  });

  it('enthält nichts Privates, auch wenn es in Meldungen, Fehlern oder im Protokoll steht', () => {
    const bericht = baueBericht(daten());
    for (const geheim of GEHEIM) expect(bericht).not.toContain(geheim);
  });

  it('zeigt die neueste Fehlermeldung zuerst und kommt ohne Fehler und Protokoll aus', () => {
    const bericht = baueBericht(daten());
    expect(bericht.indexOf('Abgleich: Authorization')).toBeLessThan(bericht.indexOf('Speichern: Quota'));
    const leer = baueBericht(daten({ fehler: [], protokoll: [], selbsttests: { kalender: null, drive: null } }));
    expect(leer).toContain('Letzte Fehlermeldungen (0)\n- keine');
    expect(leer).toContain('Anmelde-Protokoll (0)\n- leer');
  });
});
