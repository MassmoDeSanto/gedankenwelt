/**
 * Diagnose-Bericht (PHASE-6.md, Abschnitt 6): ein technischer Bericht zum Kopieren, den Massimo am
 * Einrichtungstag schicken kann, wenn etwas hakt.
 *
 * Grundsatz: **ohne jeden Notizinhalt.** Darum bekommt `baueBericht` gar keine Notizen, Listen oder
 * Tagebuchtexte, nur Anzahlen. Freie Texte (Fehlermeldungen, Hinweise, Anmelde-Protokoll) laufen
 * zusätzlich durch `bereinige`: Dort könnten Listennamen, Dateinamen oder die E-Mail-Adresse stehen.
 */
import { mehrzahl } from './mehrzahl';

/** Ein festgehaltener Fehler. `text` ist schon beim Festhalten bereinigt. */
export interface FehlerEintrag {
  /** Millisekunden seit 1970 */
  zeit: number;
  /** Woher der Fehler kam, z. B. „Abgleich“, „Speichern“, „Kalender“ */
  quelle: string;
  text: string;
}

export interface SelbsttestErgebnis {
  zeit: number;
  ok: boolean;
  /** Bei Fehlschlag: welcher Schritt (fester Text aus dem Code, kein Inhalt) */
  schritt?: string;
}

export interface DiagnoseDaten {
  jetzt: number;
  app: { stand: string; modus: string };
  geraet: {
    browser: string;
    /** Läuft als installierte App (eigenes Fenster bzw. vom Home-Bildschirm)? */
    installiert: boolean;
    online: boolean;
    /** Offline-Speicher der App-Dateien aktiv (Service Worker)? */
    offlineBereit: boolean;
    sprache: string;
    zeitzone: string;
  };
  speicher: { dauerhaft: boolean | null; belegtBytes: number | null; freiBytes: number | null };
  bestand: { notizen: number; listen: number; aufgaben: number; papierkorb: number; tagebuchtage: number };
  anmeldung: {
    status: string;
    kontoBekannt: boolean;
    /** Bis wann der Zugangsschlüssel gilt (Millisekunden), oder null */
    gueltigBis: number | null;
    drive: boolean;
    kalender: boolean;
  };
  abgleich: {
    zustand: string;
    meldung: string;
    letzterAbgleich: number | null;
    warteschlange: number;
    kalenderHinweis: string | null;
    /** Gab es beschädigte Dateien in Drive? (Der Hinweis selbst nennt Dateinamen und kommt nicht in den Bericht.) */
    driveHinweis: boolean;
    erinnerungen: boolean;
    testbetrieb: boolean;
    kalenderSimuliert: boolean;
  };
  selbsttests: { kalender: SelbsttestErgebnis | null; drive: SelbsttestErgebnis | null };
  fehler: FehlerEintrag[];
  protokoll: { zeit: number; text: string }[];
}

/** Höchstlänge eines freien Textes im Bericht */
const MAX_TEXT = 300;

/**
 * Entfernt aus einem freien Text alles, was privat sein könnte:
 * E-Mail-Adressen, Zugangsschlüssel, Text in Anführungszeichen (dort stehen Listen-, Datei- oder
 * Notiznamen), Pfade zu Markdown-Dateien. Kürzt auf 300 Zeichen.
 */
export function bereinige(text: string): string {
  let t = text
    // Zugangsschlüssel von Google und alles nach „Bearer“
    .replace(/\bya29\.[\w.-]+/g, '[Schlüssel]')
    .replace(/\bBearer\s+\S+/gi, 'Bearer [Schlüssel]')
    .replace(/\b(access_token|id_token|code)=[^&\s]+/gi, '$1=[entfernt]')
    // E-Mail-Adressen
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[E-Mail]')
    // Text in Anführungszeichen: „…“, "…", “…”, »…«, ‚…‘
    .replace(/„[^“”"]*[“”"]/g, '„…“')
    .replace(/"[^"]*"/g, '"…"')
    .replace(/“[^”]*”/g, '“…”')
    .replace(/»[^«]*«/g, '»…«')
    .replace(/‚[^‘’']*[‘’']/g, '‚…‘')
    // Pfade und Dateinamen von Markdown-Dateien (auch mit Leerzeichen bis zum Schrägstrich davor)
    .replace(/[^\s/:„"]*(\/[^/]+)*\.md\b/g, '[Datei].md');
  t = t.replace(/\s+/g, ' ').trim();
  return t.length > MAX_TEXT ? `${t.slice(0, MAX_TEXT - 1)}…` : t;
}

function zeitText(ms: number | null): string {
  if (ms === null) return '–';
  return new Date(ms).toISOString().slice(0, 19).replace('T', ' ') + ' UTC';
}

function janein(wert: boolean | null): string {
  return wert === null ? 'unbekannt' : wert ? 'ja' : 'nein';
}

function megabyte(bytes: number | null): string {
  return bytes === null ? 'unbekannt' : `${(bytes / 1_000_000).toFixed(1)} MB`;
}

function selbsttestText(e: SelbsttestErgebnis | null): string {
  if (!e) return 'noch nie gelaufen';
  return `${e.ok ? 'bestanden' : `fehlgeschlagen${e.schritt ? ` (Schritt: ${bereinige(e.schritt)})` : ''}`}, ${zeitText(e.zeit)}`;
}

/** Baut den Bericht als schlichten Text zum Kopieren. */
export function baueBericht(d: DiagnoseDaten): string {
  const z: string[] = [];
  z.push('Gedankenwelt – Diagnose-Bericht');
  z.push(`Erstellt: ${zeitText(d.jetzt)}`);
  z.push('(Enthält keine Notizen, Listennamen oder E-Mail-Adressen.)');
  z.push('');
  z.push('App');
  z.push(`- Stand: ${bereinige(d.app.stand)} (${d.app.modus})`);
  z.push('');
  z.push('Gerät');
  z.push(`- Browser: ${bereinige(d.geraet.browser)}`);
  z.push(`- Als App installiert: ${janein(d.geraet.installiert)}`);
  z.push(`- Online: ${janein(d.geraet.online)}`);
  z.push(`- Offline-Betrieb bereit: ${janein(d.geraet.offlineBereit)}`);
  z.push(`- Sprache / Zeitzone: ${bereinige(d.geraet.sprache)} / ${bereinige(d.geraet.zeitzone)}`);
  z.push('');
  z.push('Speicher');
  z.push(`- Dauerhaft erlaubt: ${janein(d.speicher.dauerhaft)}`);
  z.push(`- Belegt: ${megabyte(d.speicher.belegtBytes)}, frei: ${megabyte(d.speicher.freiBytes)}`);
  const b = d.bestand;
  z.push(
    `- Bestand: ${mehrzahl(b.notizen, 'Notiz', 'Notizen')} (davon ${mehrzahl(b.aufgaben, 'Aufgabe', 'Aufgaben')}), ` +
      `${mehrzahl(b.listen, 'Liste', 'Listen')}, ${mehrzahl(b.tagebuchtage, 'Tagebuchtag', 'Tagebuchtage')}, ` +
      `${mehrzahl(b.papierkorb, 'Eintrag', 'Einträge')} im Papierkorb`,
  );
  z.push('');
  z.push('Anmeldung bei Google');
  z.push(`- Status: ${d.anmeldung.status}`);
  z.push(`- Konto bekannt: ${janein(d.anmeldung.kontoBekannt)}`);
  z.push(`- Zugangsschlüssel gültig bis: ${zeitText(d.anmeldung.gueltigBis)}`);
  z.push(`- Berechtigung Drive: ${janein(d.anmeldung.drive)}, Kalender: ${janein(d.anmeldung.kalender)}`);
  z.push('');
  z.push('Abgleich');
  z.push(`- Zustand: ${d.abgleich.zustand}`);
  z.push(`- Meldung: ${bereinige(d.abgleich.meldung)}`);
  z.push(`- Letzter erfolgreicher Abgleich: ${zeitText(d.abgleich.letzterAbgleich)}`);
  z.push(`- Warteschlange (noch nicht hochgeladen): ${d.abgleich.warteschlange}`);
  z.push(`- Beschädigte Dateien in Drive gemeldet: ${janein(d.abgleich.driveHinweis)}`);
  z.push(`- Erinnerungen eingeschaltet: ${janein(d.abgleich.erinnerungen)}`);
  z.push(`- Hinweis Kalender: ${d.abgleich.kalenderHinweis ? bereinige(d.abgleich.kalenderHinweis) : '–'}`);
  if (d.abgleich.testbetrieb || d.abgleich.kalenderSimuliert) {
    z.push(`- Testbetrieb: Drive simuliert ${janein(d.abgleich.testbetrieb)}, Kalender simuliert ${janein(d.abgleich.kalenderSimuliert)}`);
  }
  z.push('');
  z.push('Selbsttests');
  z.push(`- Drive-Zugriff: ${selbsttestText(d.selbsttests.drive)}`);
  z.push(`- Kalender: ${selbsttestText(d.selbsttests.kalender)}`);
  z.push('');
  z.push(`Letzte Fehlermeldungen (${d.fehler.length})`);
  if (d.fehler.length === 0) z.push('- keine');
  for (const f of [...d.fehler].reverse()) z.push(`- ${zeitText(f.zeit)} · ${bereinige(f.quelle)}: ${bereinige(f.text)}`);
  z.push('');
  z.push(`Anmelde-Protokoll (${d.protokoll.length})`);
  if (d.protokoll.length === 0) z.push('- leer');
  for (const p of d.protokoll) z.push(`- ${zeitText(p.zeit)} · ${bereinige(p.text)}`);
  return z.join('\n');
}
