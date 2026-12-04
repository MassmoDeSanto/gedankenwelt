/**
 * Einstellungen → Diagnose (PHASE-6.md, Abschnitt 6): kopiert einen technischen Bericht in die
 * Zwischenablage, den Massimo schicken kann, wenn etwas hakt. Ohne jeden Notizinhalt.
 */
import { useState } from 'react';
import { useAbgleichStatus } from '../db/abgleichDienst';
import { useAnmeldung } from '../db/anmeldung';
import { sammleDiagnose } from '../db/diagnoseDaten';
import { leereFehler, leseFehler } from '../db/fehlerprotokoll';
import { baueBericht } from '../logik/diagnose';
import { mehrzahl } from '../logik/mehrzahl';
import { zeigeMeldung } from './meldung';

/** Kopieren über die heutige Schnittstelle der Browser. */
async function kopiereNeu(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * Ersatzweg, falls der Browser die Zwischenablage verweigert (manche eingebetteten Browser tun das):
 * Text in ein unsichtbares Feld legen, markieren und mit dem älteren Kopierbefehl kopieren.
 */
function kopiereAlt(text: string): boolean {
  const vorher = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const feld = document.createElement('textarea');
  feld.value = text;
  feld.setAttribute('readonly', '');
  feld.style.position = 'fixed';
  feld.style.opacity = '0';
  document.body.appendChild(feld);
  feld.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    feld.remove();
    // Der Fokus kehrt zum Knopf zurück (wichtig für die Bedienung per Tastatur).
    vorher?.focus();
  }
}

export function DiagnoseBereich() {
  const abgleich = useAbgleichStatus();
  const anmeldung = useAnmeldung();
  const [bericht, setBericht] = useState<string | null>(null);
  const [anzahlFehler, setAnzahlFehler] = useState(() => leseFehler().length);

  const kopiere = async () => {
    const text = baueBericht(await sammleDiagnose(abgleich, anmeldung));
    setBericht(text);
    if ((await kopiereNeu(text)) || kopiereAlt(text)) {
      zeigeMeldung('Bericht kopiert. Du kannst ihn jetzt in den Chat einfügen.');
    } else {
      zeigeMeldung('Kopieren hat nicht geklappt. Markiere den Bericht unten und kopiere ihn von Hand.');
    }
  };

  return (
    <section className="karte">
      <div className="etikett">Diagnose</div>
      <div className="einstellung">
        <span>
          Diagnose-Bericht
          <span className="hinweis klein">
            Technische Angaben zu App, Gerät, Anmeldung und Abgleich, dazu die letzten Fehlermeldungen. Ohne Notizen,
            Listennamen und E-Mail-Adresse.
          </span>
        </span>
        <button className="knopf" onClick={() => void kopiere()}>
          Bericht kopieren
        </button>
      </div>
      {bericht && (
        <>
          {/* tabIndex: Der Kasten scrollt, darum muss er auch per Tastatur erreichbar sein. */}
          <pre className="diagnose-bericht" aria-label="Diagnose-Bericht" tabIndex={0}>
            {bericht}
          </pre>
          <div className="knopfreihe">
            <button className="knopf" onClick={() => setBericht(null)}>
              Bericht ausblenden
            </button>
            {anzahlFehler > 0 && (
              <button
                className="knopf"
                onClick={() => {
                  leereFehler();
                  setAnzahlFehler(0);
                  zeigeMeldung('Die Liste der Fehlermeldungen ist leer.');
                }}
              >
                {mehrzahl(anzahlFehler, 'Fehlermeldung', 'Fehlermeldungen')} vergessen
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
