/**
 * Sammelt die Angaben für den Diagnose-Bericht (`src/logik/diagnose.ts`) aus Browser, Speicher,
 * Anmeldung und Abgleich. Von Notizen und Listen werden nur Anzahlen gezählt, nie Texte gelesen.
 */
import { DRIVE_SCOPE, KALENDER_SCOPE } from '../konfig';
import type { DiagnoseDaten } from '../logik/diagnose';
import type { AbgleichStatus } from './abgleichDienst';
import { erinnerungenAktiv, istKalenderSimuliert, istTestbetrieb } from './abgleichDienst';
import { hatBerechtigung, leseProtokoll, type AnmeldeZustand } from './anmeldung';
import { leseFehler, leseSelbsttests } from './fehlerprotokoll';
import { leseZustand } from './speicher';

async function speicherAngaben(): Promise<DiagnoseDaten['speicher']> {
  try {
    const [dauerhaft, schaetzung] = await Promise.all([
      navigator.storage?.persisted?.() ?? Promise.resolve(null),
      navigator.storage?.estimate?.() ?? Promise.resolve(null),
    ]);
    const belegt = schaetzung?.usage ?? null;
    const gesamt = schaetzung?.quota ?? null;
    return { dauerhaft, belegtBytes: belegt, freiBytes: belegt !== null && gesamt !== null ? gesamt - belegt : null };
  } catch {
    return { dauerhaft: null, belegtBytes: null, freiBytes: null };
  }
}

export async function sammleDiagnose(abgleich: AbgleichStatus, anmeldung: AnmeldeZustand): Promise<DiagnoseDaten> {
  const z = leseZustand();
  let notizen = 0;
  let aufgaben = 0;
  let papierkorb = 0;
  for (const n of z.notizen.values()) {
    if (n.geloescht) papierkorb++;
    else {
      notizen++;
      if (n.aufgabe) aufgaben++;
    }
  }
  let listen = 0;
  for (const l of z.listen.values()) {
    if (l.geloescht) papierkorb++;
    else listen++;
  }
  const tagebuchtage = [...z.tagebuchtage.values()].filter((t) => !t.geloescht).length;
  const installiert =
    window.matchMedia?.('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;

  return {
    jetzt: Date.now(),
    app: { stand: __APP_STAND__, modus: import.meta.env.DEV ? 'Entwicklungsversion' : 'veröffentlicht' },
    geraet: {
      browser: navigator.userAgent,
      installiert,
      online: navigator.onLine,
      offlineBereit: !!navigator.serviceWorker?.controller,
      sprache: navigator.language,
      zeitzone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    speicher: await speicherAngaben(),
    bestand: { notizen, listen, aufgaben, papierkorb, tagebuchtage },
    anmeldung: {
      status: anmeldung.status,
      kontoBekannt: !!anmeldung.konto,
      gueltigBis: anmeldung.gueltigBis,
      drive: hatBerechtigung(DRIVE_SCOPE),
      kalender: hatBerechtigung(KALENDER_SCOPE),
    },
    abgleich: {
      zustand: abgleich.zustand,
      meldung: abgleich.meldung,
      letzterAbgleich: abgleich.letzterAbgleich,
      warteschlange: abgleich.offen,
      kalenderHinweis: abgleich.kalenderHinweis,
      driveHinweis: !!abgleich.driveHinweis,
      erinnerungen: erinnerungenAktiv(),
      testbetrieb: istTestbetrieb(),
      kalenderSimuliert: istKalenderSimuliert(),
    },
    selbsttests: leseSelbsttests(),
    fehler: leseFehler(),
    protokoll: leseProtokoll(),
  };
}
