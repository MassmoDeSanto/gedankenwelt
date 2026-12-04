/**
 * Der Speicher der App.
 *
 * Alle Notizen und Listen liegen im Arbeitsspeicher (schnell zu lesen, die Suche
 * arbeitet darauf) und werden bei jeder Änderung zusätzlich in die Datenbank im
 * Browser geschrieben (bleibt nach dem Neuladen erhalten).
 *
 * Die Oberfläche „abonniert“ den Speicher und zeichnet sich bei jeder Änderung neu.
 */
import { useSyncExternalStore } from 'react';
import { zuDateien } from '../logik/markdown';
import { abgelaufen } from '../logik/papierkorb';
import { packe } from '../logik/zip';
import { schreibFehlerText } from '../logik/speicherfehler';
import { Suchindex } from '../logik/suche';
import {
  EINGANG_ID,
  STANDARD_EINSTELLUNGEN,
  TAGEBUCH_ID,
  eingangsListe,
  ergaenzeAufgabe,
  tagebuchListe,
  type Datenbestand,
  type Einstellungen,
  type Gewohnheit,
  type ImportEintrag,
  type Impulse,
  type Liste,
  type Notiz,
  type SchreibErinnerung,
  type Tagebuchtag,
  type VerlaufEintrag,
} from '../modell/typen';
import { db } from './db';
import { notiereFehler } from './fehlerprotokoll';

export interface Zustand {
  geladen: boolean;
  notizen: Map<string, Notiz>;
  listen: Map<string, Liste>;
  einstellungen: Einstellungen;
  verlauf: VerlaufEintrag[];
  /** Import-Verlauf (PHASE-4.md, Abschnitt 6) */
  importe: ImportEintrag[];
  /** Überschriften und Bewertungen im Tagebuch, je ID */
  tagebuchtage: Map<string, Tagebuchtag>;
  /** Gewohnheiten im Tagebuch, je ID */
  gewohnheiten: Map<string, Gewohnheit>;
  /** Eigene Schreibimpulse; null = die eingebaute Liste */
  impulse: Impulse | null;
  /** Tägliche Schreib-Erinnerung; null = nie eingestellt (aus) */
  schreiberinnerung: SchreibErinnerung | null;
}

let zustand: Zustand = {
  geladen: false,
  notizen: new Map(),
  listen: new Map(),
  einstellungen: { ...STANDARD_EINSTELLUNGEN },
  verlauf: [],
  importe: [],
  tagebuchtage: new Map(),
  gewohnheiten: new Map(),
  impulse: null,
  schreiberinnerung: null,
};

export const suchindex = new Suchindex();

const hoerer = new Set<() => void>();

function abonniere(h: () => void): () => void {
  hoerer.add(h);
  return () => hoerer.delete(h);
}

export function leseZustand(): Zustand {
  return zustand;
}

/** Meldet der Oberfläche, dass sich etwas geändert hat. */
function melde(teil: Partial<Zustand> = {}): void {
  zustand = { ...zustand, ...teil };
  for (const h of hoerer) h();
}

/** Für React-Komponenten: liefert den aktuellen Zustand und zeichnet bei Änderungen neu. */
export function useZustand(): Zustand {
  return useSyncExternalStore(abonniere, leseZustand);
}

/**
 * Wird nach jeder Änderung durch den Nutzer aufgerufen. Der Abgleich-Dienst hängt sich
 * hier ein, um die Änderung in die Warteschlange einzutragen und bald hochzuladen.
 */
let nachAenderung: ((ids: string[]) => void) | null = null;
/** Wird aufgerufen, wenn der ganze Bestand ersetzt wurde (Import, „Alles löschen“). */
let nachErsetzen: (() => void) | null = null;

export function setzeAbgleichHaken(aenderung: ((ids: string[]) => void) | null, ersetzen: (() => void) | null): void {
  nachAenderung = aenderung;
  nachErsetzen = ersetzen;
}

// ───────────────────────── Fehler beim Speichern ─────────────────────────

/**
 * Schlägt das Speichern in der Browser-Datenbank fehl (Speicher voll, Browser verweigert …),
 * bleibt die Änderung im Arbeitsspeicher und die Oberfläche zeigt eine Warnung, bis
 * „Erneut speichern“ geklappt hat. So geht nichts still verloren.
 */
let speicherProblem: string | null = null;
const problemHoerer = new Set<() => void>();

function setzeSpeicherProblem(text: string | null): void {
  speicherProblem = text;
  for (const h of problemHoerer) h();
}

export function useSpeicherProblem(): string | null {
  return useSyncExternalStore(
    (h) => {
      problemHoerer.add(h);
      return () => problemHoerer.delete(h);
    },
    () => speicherProblem,
  );
}

function meldeFehler(fehler: unknown): void {
  console.error('Speichern in der Browser-Datenbank ist fehlgeschlagen:', fehler);
  notiereFehler('Speichern', fehler);
  setzeSpeicherProblem(schreibFehlerText(fehler));
}

/** Schreibt den ganzen Stand aus dem Arbeitsspeicher noch einmal in die Datenbank. */
export async function speichereAllesErneut(): Promise<boolean> {
  try {
    await schreibeAllesInDatenbank(alsBestand());
    setzeSpeicherProblem(null);
    return true;
  } catch (fehler) {
    meldeFehler(fehler);
    return false;
  }
}

// ───────────────────────── Schreiben ─────────────────────────

export function sichereNotizen(notizen: Notiz[]): void {
  if (notizen.length === 0) return;
  for (const n of notizen) {
    zustand.notizen.set(n.id, n);
    suchindex.aktualisiere(n);
  }
  db.notizen.bulkPut(notizen).catch(meldeFehler);
  nachAenderung?.(notizen.map((n) => n.id));
  melde();
}

export function sichereListen(listen: Liste[]): void {
  if (listen.length === 0) return;
  for (const l of listen) zustand.listen.set(l.id, l);
  db.listen.bulkPut(listen).catch(meldeFehler);
  nachAenderung?.(listen.map((l) => l.id));
  melde();
}

/** Endgültig löschen (Papierkorb leeren oder 30 Tage abgelaufen). */
export function entferneEndgueltig(notizIds: string[], listenIds: string[]): void {
  if (notizIds.length === 0 && listenIds.length === 0) return;
  for (const id of notizIds) {
    zustand.notizen.delete(id);
    suchindex.entferne(id);
  }
  for (const id of listenIds) zustand.listen.delete(id);
  db.notizen.bulkDelete(notizIds).catch(meldeFehler);
  db.listen.bulkDelete(listenIds).catch(meldeFehler);
  nachAenderung?.([...notizIds, ...listenIds]);
  melde();
}

export function sichereEinstellungen(einstellungen: Einstellungen): void {
  db.meta.put({ schluessel: 'einstellungen', wert: einstellungen }).catch(meldeFehler);
  nachAenderung?.(['_einstellungen']);
  melde({ einstellungen });
}

/** Der Verlauf ändert nichts Sichtbares, darum wird die Oberfläche hier nicht benachrichtigt. */
export function sichereVerlauf(verlauf: VerlaufEintrag[]): void {
  zustand.verlauf = verlauf;
  db.meta.put({ schluessel: 'tagesgedanke_verlauf', wert: verlauf }).catch(meldeFehler);
  nachAenderung?.(['_verlauf']);
}

/** Import-Verlauf speichern. Er wandert wie die Einstellungen über `_meta.json` nach Drive. */
export function sichereImporte(importe: ImportEintrag[]): void {
  db.meta.put({ schluessel: 'importe', wert: importe }).catch(meldeFehler);
  nachAenderung?.(['_importe']);
  melde({ importe });
}

/** Überschrift oder Bewertung eines Tagebuchtags speichern. Alle Tage stehen unter einem Schlüssel. */
export function sichereTagebuchtag(tag: Tagebuchtag): void {
  const tagebuchtage = new Map(zustand.tagebuchtage);
  tagebuchtage.set(tag.id, tag);
  db.meta.put({ schluessel: 'tagebuchtage', wert: [...tagebuchtage.values()] }).catch(meldeFehler);
  nachAenderung?.([tag.id]);
  melde({ tagebuchtage });
}

/** Gewohnheiten speichern (angelegt, umbenannt, umsortiert, (de)aktiviert). */
export function sichereGewohnheiten(geaendert: Gewohnheit[]): void {
  const gewohnheiten = new Map(zustand.gewohnheiten);
  for (const g of geaendert) gewohnheiten.set(g.id, g);
  db.meta.put({ schluessel: 'gewohnheiten', wert: [...gewohnheiten.values()] }).catch(meldeFehler);
  nachAenderung?.(geaendert.map((g) => g.id));
  melde({ gewohnheiten });
}

/** Eigene Schreibimpulse speichern. Zurück zur eingebauten Liste heißt: sie als eigene Liste übernehmen. */
export function sichereImpulse(impulse: Impulse): void {
  db.meta.put({ schluessel: 'impulse', wert: impulse }).catch(meldeFehler);
  nachAenderung?.(['_impulse']);
  melde({ impulse });
}

export function sichereSchreibErinnerung(schreiberinnerung: SchreibErinnerung): void {
  db.meta.put({ schluessel: 'schreiberinnerung', wert: schreiberinnerung }).catch(meldeFehler);
  nachAenderung?.(['_schreiberinnerung']);
  melde({ schreiberinnerung });
}

// ───────────────────────── Ergebnis eines Abgleichs übernehmen ─────────────────────────

function gleicheNotiz(a: Notiz, b: Notiz): boolean {
  return (
    a === b ||
    (a.geaendert === b.geaendert &&
      a.text === b.text &&
      a.liste_id === b.liste_id &&
      a.position === b.position &&
      a.geloescht === b.geloescht &&
      a.tagebuch_tag === b.tagebuch_tag &&
      JSON.stringify(a.aufgabe) === JSON.stringify(b.aufgabe))
  );
}

/**
 * Übernimmt den zusammengeführten Stand aus dem Abgleich. Es wird nur geschrieben, was sich
 * wirklich unterscheidet. Diese Änderungen kommen aus Drive und wandern darum NICHT wieder
 * in die Warteschlange.
 */
export function uebernimmAbgleich(bestand: Datenbestand): void {
  const sollNotizen = new Map(bestand.notizen.map((n) => [n.id, n]));
  const sollListen = new Map(bestand.listen.map((l) => [l.id, l]));

  const neueNotizen = bestand.notizen.filter((n) => {
    const alt = zustand.notizen.get(n.id);
    return !alt || !gleicheNotiz(alt, n);
  });
  const neueListen = bestand.listen.filter((l) => {
    const alt = zustand.listen.get(l.id);
    return !alt || JSON.stringify(alt) !== JSON.stringify(l);
  });
  const wegNotizen = [...zustand.notizen.keys()].filter((id) => !sollNotizen.has(id));
  const wegListen = [...zustand.listen.keys()].filter((id) => !sollListen.has(id));

  for (const n of neueNotizen) {
    zustand.notizen.set(n.id, n);
    suchindex.aktualisiere(n);
  }
  for (const id of wegNotizen) {
    zustand.notizen.delete(id);
    suchindex.entferne(id);
  }
  for (const l of neueListen) zustand.listen.set(l.id, l);
  for (const id of wegListen) zustand.listen.delete(id);

  if (neueNotizen.length > 0) db.notizen.bulkPut(neueNotizen).catch(meldeFehler);
  if (neueListen.length > 0) db.listen.bulkPut(neueListen).catch(meldeFehler);
  if (wegNotizen.length > 0) db.notizen.bulkDelete(wegNotizen).catch(meldeFehler);
  if (wegListen.length > 0) db.listen.bulkDelete(wegListen).catch(meldeFehler);

  const einstellungenNeu = JSON.stringify(zustand.einstellungen) !== JSON.stringify(bestand.einstellungen);
  if (einstellungenNeu) db.meta.put({ schluessel: 'einstellungen', wert: bestand.einstellungen }).catch(meldeFehler);
  if (JSON.stringify(zustand.verlauf) !== JSON.stringify(bestand.tagesgedanke_verlauf)) {
    zustand.verlauf = bestand.tagesgedanke_verlauf;
    db.meta.put({ schluessel: 'tagesgedanke_verlauf', wert: bestand.tagesgedanke_verlauf }).catch(meldeFehler);
  }

  const importe = bestand.importe ?? [];
  const importeNeu = JSON.stringify(zustand.importe) !== JSON.stringify(importe);
  if (importeNeu) db.meta.put({ schluessel: 'importe', wert: importe }).catch(meldeFehler);

  const tage = bestand.tagebuchtage ?? [];
  const tageNeu = JSON.stringify([...zustand.tagebuchtage.values()].sort(nachId)) !== JSON.stringify([...tage].sort(nachId));
  if (tageNeu) db.meta.put({ schluessel: 'tagebuchtage', wert: tage }).catch(meldeFehler);

  const gewohnheiten = bestand.gewohnheiten ?? [];
  const gewohnheitenNeu =
    JSON.stringify([...zustand.gewohnheiten.values()].sort(nachId)) !== JSON.stringify([...gewohnheiten].sort(nachId));
  if (gewohnheitenNeu) db.meta.put({ schluessel: 'gewohnheiten', wert: gewohnheiten }).catch(meldeFehler);

  const impulse = bestand.impulse ?? null;
  const impulseNeu = JSON.stringify(zustand.impulse) !== JSON.stringify(impulse);
  if (impulseNeu) db.meta.put({ schluessel: 'impulse', wert: impulse }).catch(meldeFehler);

  const se = bestand.schreiberinnerung ?? null;
  const seNeu = JSON.stringify(zustand.schreiberinnerung) !== JSON.stringify(se);
  if (seNeu) db.meta.put({ schluessel: 'schreiberinnerung', wert: se }).catch(meldeFehler);

  const geaendert =
    neueNotizen.length + neueListen.length + wegNotizen.length + wegListen.length > 0 ||
    einstellungenNeu ||
    importeNeu ||
    tageNeu ||
    gewohnheitenNeu ||
    impulseNeu ||
    seNeu;
  if (geaendert) {
    melde({
      ...(einstellungenNeu ? { einstellungen: bestand.einstellungen } : {}),
      ...(importeNeu ? { importe } : {}),
      ...(tageNeu ? { tagebuchtage: new Map(tage.map((t) => [t.id, t])) } : {}),
      ...(gewohnheitenNeu ? { gewohnheiten: new Map(gewohnheiten.map((g) => [g.id, g])) } : {}),
      ...(impulseNeu ? { impulse } : {}),
      ...(seNeu ? { schreiberinnerung: se } : {}),
    });
  }
}

const nachId = (a: { id: string }, b: { id: string }) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

// ───────────────────────── Laden und Ersetzen ─────────────────────────

/** Entfernt, was länger als 30 Tage im Papierkorb liegt. */
function raeumePapierkorbAuf(): void {
  const jetzt = new Date();
  const notizIds = [...zustand.notizen.values()].filter((n) => n.geloescht && abgelaufen(n.geloescht, jetzt)).map((n) => n.id);
  const listenIds = [...zustand.listen.values()].filter((l) => l.geloescht && abgelaufen(l.geloescht, jetzt)).map((l) => l.id);
  entferneEndgueltig(notizIds, listenIds);
}

/** Beim Start: alles aus der Browser-Datenbank in den Arbeitsspeicher holen. */
export async function ladeAlles(): Promise<void> {
  const [gespeichert, listen, meta] = await Promise.all([db.notizen.toArray(), db.listen.toArray(), db.meta.toArray()]);
  // Aufgaben aus älteren Versionen der App bekommen die später hinzugekommenen Felder.
  const notizen = gespeichert.map((n) => (n.aufgabe ? { ...n, aufgabe: ergaenzeAufgabe(n.aufgabe) } : n));
  const einstellungen = meta.find((m) => m.schluessel === 'einstellungen')?.wert as Einstellungen | undefined;
  const verlauf = meta.find((m) => m.schluessel === 'tagesgedanke_verlauf')?.wert as VerlaufEintrag[] | undefined;
  const importe = meta.find((m) => m.schluessel === 'importe')?.wert as ImportEintrag[] | undefined;
  const tage = meta.find((m) => m.schluessel === 'tagebuchtage')?.wert as Tagebuchtag[] | undefined;
  const gewohnheiten = meta.find((m) => m.schluessel === 'gewohnheiten')?.wert as Gewohnheit[] | undefined;
  const impulse = meta.find((m) => m.schluessel === 'impulse')?.wert as Impulse | null | undefined;
  const se = meta.find((m) => m.schluessel === 'schreiberinnerung')?.wert as SchreibErinnerung | null | undefined;

  zustand = {
    geladen: true,
    notizen: new Map(notizen.map((n) => [n.id, n])),
    listen: new Map(listen.map((l) => [l.id, l])),
    einstellungen: { ...STANDARD_EINSTELLUNGEN, ...einstellungen },
    verlauf: verlauf ?? [],
    importe: importe ?? [],
    tagebuchtage: new Map((tage ?? []).map((t) => [t.id, t])),
    gewohnheiten: new Map((gewohnheiten ?? []).map((g) => [g.id, g])),
    impulse: impulse ?? null,
    schreiberinnerung: se ?? null,
  };
  suchindex.setzeAlle(notizen);

  if (!zustand.listen.has(EINGANG_ID)) sichereListen([eingangsListe()]);
  if (!zustand.listen.has(TAGEBUCH_ID)) sichereListen([tagebuchListe()]);
  raeumePapierkorbAuf();
  melde();
}

/** Der gesamte Datenbestand, z. B. für den Export. */
export function alsBestand(): Datenbestand {
  return {
    listen: [...zustand.listen.values()],
    notizen: [...zustand.notizen.values()],
    einstellungen: zustand.einstellungen,
    tagesgedanke_verlauf: zustand.verlauf,
    ...(zustand.importe.length > 0 ? { importe: zustand.importe } : {}),
    ...(zustand.tagebuchtage.size > 0 ? { tagebuchtage: [...zustand.tagebuchtage.values()] } : {}),
    ...(zustand.gewohnheiten.size > 0 ? { gewohnheiten: [...zustand.gewohnheiten.values()] } : {}),
    ...(zustand.impulse ? { impulse: zustand.impulse } : {}),
    ...(zustand.schreiberinnerung ? { schreiberinnerung: zustand.schreiberinnerung } : {}),
  };
}

/**
 * Schreibt einen ganzen Datenbestand in die Datenbank – in einem Rutsch („Transaktion“):
 * Klappt etwas nicht, bleibt der alte Inhalt vollständig erhalten.
 */
async function schreibeAllesInDatenbank(bestand: Datenbestand): Promise<void> {
  await db.transaction('rw', db.notizen, db.listen, db.meta, async () => {
    await Promise.all([db.notizen.clear(), db.listen.clear(), db.meta.clear()]);
    await db.notizen.bulkPut(bestand.notizen);
    await db.listen.bulkPut(bestand.listen);
    await db.meta.bulkPut([
      { schluessel: 'einstellungen', wert: bestand.einstellungen },
      { schluessel: 'tagesgedanke_verlauf', wert: bestand.tagesgedanke_verlauf },
      { schluessel: 'importe', wert: bestand.importe ?? [] },
      { schluessel: 'tagebuchtage', wert: bestand.tagebuchtage ?? [] },
      { schluessel: 'gewohnheiten', wert: bestand.gewohnheiten ?? [] },
      { schluessel: 'impulse', wert: bestand.impulse ?? null },
      { schluessel: 'schreiberinnerung', wert: bestand.schreiberinnerung ?? null },
    ]);
  });
}

/** Automatische Sicherung, bevor der ganze Bestand ersetzt wird (ZIP-Import, „Neu aus Drive laden“). */
export interface AutoSicherung {
  zeit: number;
  /** z. B. „vor dem ZIP-Import“ */
  anlass: string;
  zip: Uint8Array;
}

// Liegt in der Tabelle „abgleich“, weil `ersetzeAlles` die Tabelle „meta“ leert.
const AUTO_SICHERUNG = 'sicherung-vor-ersetzen';

/**
 * Sichert den jetzigen Stand als ZIP in der Browser-Datenbank (nur die jeweils letzte).
 * Schlägt das fehl, wirft die Funktion – dann darf auch nichts ersetzt werden.
 */
export async function sichereVorErsetzen(anlass: string): Promise<void> {
  const sicherung: AutoSicherung = { zeit: Date.now(), anlass, zip: packe(zuDateien(alsBestand())) };
  await db.abgleich.put({ schluessel: AUTO_SICHERUNG, wert: sicherung });
}

export async function leseAutoSicherung(): Promise<AutoSicherung | null> {
  return ((await db.abgleich.get(AUTO_SICHERUNG))?.wert as AutoSicherung | undefined) ?? null;
}

/** Ersetzt alles durch einen anderen Datenbestand (Import oder „Alles löschen“). */
export async function ersetzeAlles(bestand: Datenbestand): Promise<void> {
  const listen = [...bestand.listen];
  if (!listen.some((l) => l.id === EINGANG_ID)) listen.push(eingangsListe());
  if (!listen.some((l) => l.id === TAGEBUCH_ID)) listen.push(tagebuchListe());

  await schreibeAllesInDatenbank({ ...bestand, listen });
  setzeSpeicherProblem(null);

  zustand = {
    geladen: true,
    notizen: new Map(bestand.notizen.map((n) => [n.id, n])),
    listen: new Map(listen.map((l) => [l.id, l])),
    einstellungen: bestand.einstellungen,
    verlauf: bestand.tagesgedanke_verlauf,
    importe: bestand.importe ?? [],
    tagebuchtage: new Map((bestand.tagebuchtage ?? []).map((t) => [t.id, t])),
    gewohnheiten: new Map((bestand.gewohnheiten ?? []).map((g) => [g.id, g])),
    impulse: bestand.impulse ?? null,
    schreiberinnerung: bestand.schreiberinnerung ?? null,
  };
  suchindex.setzeAlle(bestand.notizen);
  raeumePapierkorbAuf();
  nachErsetzen?.();
  melde();
}
