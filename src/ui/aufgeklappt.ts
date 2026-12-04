/**
 * Merkt sich, welche Notizen mit Namen aufgeklappt sind – nur auf diesem Gerät
 * (im Schlüssel-Wert-Speicher des Browsers, „localStorage“). Geht bewusst nicht nach Drive:
 * Was man aufgeklappt haben will, hängt vom Gerät ab, und das Dateiformat bleibt unverändert.
 */
const SCHLUESSEL = 'gedankenwelt.aufgeklappt';
/** Obergrenze, damit sich Kennungen längst gelöschter Notizen nicht endlos sammeln. */
const HOECHSTENS = 300;

function lies(): string[] {
  try {
    const roh = localStorage.getItem(SCHLUESSEL);
    const wert: unknown = roh ? JSON.parse(roh) : [];
    return Array.isArray(wert) ? wert.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function istAufgeklappt(id: string): boolean {
  return lies().includes(id);
}

export function merkeAufgeklappt(id: string, offen: boolean): void {
  // Zuletzt Aufgeklapptes steht hinten; beim Kürzen fallen die ältesten weg.
  const ids = lies().filter((x) => x !== id);
  if (offen) ids.push(id);
  try {
    localStorage.setItem(SCHLUESSEL, JSON.stringify(ids.slice(-HOECHSTENS)));
  } catch {
    // Speicher gesperrt (z. B. privates Fenster): dann eben ohne Merken
  }
}
