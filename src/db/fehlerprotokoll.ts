/**
 * Fehlerprotokoll und Selbsttest-Ergebnisse für den Diagnose-Bericht (Einstellungen → Diagnose).
 *
 * Liegt nur im localStorage dieses Geräts und wandert nirgendwohin, bis Massimo den Bericht selbst
 * kopiert. Fehlertexte werden schon beim Festhalten bereinigt (`bereinige`), damit auch hier keine
 * Listennamen, Dateinamen, E-Mail-Adressen oder Schlüssel liegen.
 */
import { bereinige, type FehlerEintrag, type SelbsttestErgebnis } from '../logik/diagnose';

const FEHLER = 'gedankenwelt.fehlerprotokoll';
const SELBSTTESTS = 'gedankenwelt.selbsttests';
/** So viele Fehler bleiben stehen (die neuesten) */
const MAX_FEHLER = 20;

function lies<T>(schluessel: string): T | null {
  try {
    const roh = localStorage.getItem(schluessel);
    return roh ? (JSON.parse(roh) as T) : null;
  } catch {
    return null;
  }
}

function merke(schluessel: string, wert: unknown): void {
  try {
    localStorage.setItem(schluessel, JSON.stringify(wert));
  } catch {
    // Speicher voll oder gesperrt: Das Protokoll ist nur eine Hilfe, die App läuft weiter.
  }
}

function alsText(fehler: unknown): string {
  if (fehler instanceof Error) return `${fehler.name !== 'Error' ? `${fehler.name}: ` : ''}${fehler.message}`;
  if (typeof fehler === 'string') return fehler;
  return 'Unbekannter Fehler.';
}

/** Hält einen Fehler fest. `quelle` sagt, wo er auftrat (z. B. „Abgleich“). */
export function notiereFehler(quelle: string, fehler: unknown): void {
  const eintrag: FehlerEintrag = { zeit: Date.now(), quelle, text: bereinige(alsText(fehler)) };
  const bisher = leseFehler();
  // Derselbe Fehler kurz hintereinander (z. B. bei jedem Tastendruck) zählt nur einmal.
  const letzter = bisher[bisher.length - 1];
  if (letzter && letzter.quelle === eintrag.quelle && letzter.text === eintrag.text && eintrag.zeit - letzter.zeit < 60_000) return;
  merke(FEHLER, [...bisher, eintrag].slice(-MAX_FEHLER));
}

export function leseFehler(): FehlerEintrag[] {
  return lies<FehlerEintrag[]>(FEHLER) ?? [];
}

export function leereFehler(): void {
  merke(FEHLER, []);
}

export type Selbsttest = 'drive' | 'kalender';

export function merkeSelbsttest(art: Selbsttest, ok: boolean, schritt?: string): void {
  const alle = leseSelbsttests();
  merke(SELBSTTESTS, { ...alle, [art]: { zeit: Date.now(), ok, ...(schritt ? { schritt } : {}) } satisfies SelbsttestErgebnis });
}

export function leseSelbsttests(): Record<Selbsttest, SelbsttestErgebnis | null> {
  return { drive: null, kalender: null, ...lies<Partial<Record<Selbsttest, SelbsttestErgebnis>>>(SELBSTTESTS) };
}
