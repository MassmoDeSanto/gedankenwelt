/**
 * Eingabe-Blatt für To-dos (README Abschnitt 16): ein Fenster zum Anlegen und Ändern, auf der
 * Startseite und im Dashboard. Alles wird erst mit „Anlegen“ bzw. „Speichern“ übernommen.
 * Beim Anlegen fehlt „Stand“ – neue Aufgaben beginnen immer offen.
 */
import { useState, type ReactNode } from 'react';
import { loescheNotiz, setzeErledigt, speichereAufgabe } from '../db/aktionen';
import {
  SCHNELLWERTE,
  alsSchnellwert,
  ausSchnellwert,
  endeKurz,
  wiederholungKurz,
  type Schnellwert,
} from '../logik/wiederholung';
import { faelligDatum, faelligUhrzeit, formatStempel, lokalesDatum, verschiebeDatum } from '../logik/zeit';
import { EINGANG_ID, TAGEBUCH_ID, type Notiz, type Prioritaet, type Stand, type Wiederholung } from '../modell/typen';
import { ERINNERUNGEN, WiederholungDialog } from './AufgabenMenue';
import { BestaetigungsDialog, Dialog, klassen, useListenBaum } from './Bausteine';

const PRIOS: { wert: Prioritaet; text: string }[] = [
  { wert: 'hoch', text: 'hoch' },
  { wert: 'mittel', text: 'mittel' },
  { wert: 'niedrig', text: 'niedrig' },
];

export function AufgabenBlatt({
  notiz,
  liste_id = EINGANG_ID,
  onSchliessen,
}: {
  /** Vorhandene Aufgabe zum Ändern; ohne = neue Aufgabe anlegen */
  notiz?: Notiz;
  /** Vorgewählte Liste für eine neue Aufgabe */
  liste_id?: string;
  onSchliessen: () => void;
}) {
  const baum = useListenBaum().filter((e) => e.liste.id !== TAGEBUCH_ID);
  const a = notiz?.aufgabe;
  const heute = lokalesDatum();

  const [text, setText] = useState(notiz?.text ?? '');
  const [datum, setDatum] = useState(a?.faellig ? faelligDatum(a.faellig) : '');
  const [uhrzeit, setUhrzeit] = useState(a?.faellig ? (faelligUhrzeit(a.faellig) ?? '') : '');
  const [erinnerung, setErinnerung] = useState(a?.erinnerung ?? 0);
  const [wiederholung, setWiederholung] = useState<Wiederholung | null>(a?.wiederholung ?? null);
  const [prioritaet, setPrioritaet] = useState<Prioritaet | null>(a?.prioritaet ?? null);
  const [stand, setStand] = useState<Stand>(a?.stand ?? 'offen');
  const [liste, setListe] = useState(notiz?.liste_id ?? liste_id);
  const [eigene, setEigene] = useState(false);
  const [fragLoeschen, setFragLoeschen] = useState(false);
  const [fehlt, setFehlt] = useState(false);

  const bezug = datum || heute;
  const schnellwert = wiederholung ? alsSchnellwert(wiederholung, bezug) : null;

  const speichere = () => {
    if (!text.trim()) {
      setFehlt(true);
      return;
    }
    speichereAufgabe(notiz?.id ?? null, {
      text,
      liste_id: liste,
      faellig: datum ? (uhrzeit ? `${datum}T${uhrzeit}` : datum) : null,
      erinnerung,
      wiederholung,
      prioritaet,
      stand,
    });
    onSchliessen();
  };

  const tag = (wert: string, beschriftung: string) => (
    <button
      type="button"
      className={klassen('blatt-chip', datum === wert && 'an')}
      aria-pressed={datum === wert}
      onClick={() => setDatum(datum === wert ? '' : wert)}
    >
      {beschriftung}
    </button>
  );

  return (
    <Dialog titel={notiz ? 'To-do ändern' : 'Neues To-do'} onSchliessen={onSchliessen}>
      <form
        className="blatt"
        onSubmit={(e) => {
          e.preventDefault();
          speichere();
        }}
      >
        <div className="blatt-inhalt">
          <textarea
            className="eingabe blatt-text"
            aria-label="Was ist zu tun?"
            placeholder="Was ist zu tun?"
            rows={2}
            autoFocus={!notiz}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setFehlt(false);
            }}
            onKeyDown={(e) => {
              // Enter legt an, Umschalt+Enter macht eine neue Zeile.
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                speichere();
              }
            }}
          />
          {fehlt && <p className="blatt-fehler">Schreib zuerst, was zu tun ist.</p>}

          <Feld titel="Fällig">
            <div className="blatt-reihe">
              {tag(heute, 'Heute')}
              {tag(verschiebeDatum(heute, 1), 'Morgen')}
              {tag(verschiebeDatum(heute, 7), 'In 1 Woche')}
              <span className="blatt-mit-leeren blatt-datum">
                <input type="date" aria-label="Datum" value={datum} onChange={(e) => setDatum(e.target.value)} />
                {datum && (
                  <Leeren
                    beschriftung="Datum entfernen"
                    onLeeren={() => {
                      // Ohne Datum gibt es keine Uhrzeit.
                      setDatum('');
                      setUhrzeit('');
                    }}
                  />
                )}
              </span>
            </div>
          </Feld>

          <div className="blatt-zwei">
            <Feld titel="Uhrzeit (optional)">
              <span className="blatt-mit-leeren">
                <input
                  type="time"
                  aria-label="Uhrzeit"
                  value={uhrzeit}
                  disabled={!datum}
                  onChange={(e) => setUhrzeit(e.target.value)}
                />
                {uhrzeit && datum && <Leeren beschriftung="Uhrzeit entfernen" onLeeren={() => setUhrzeit('')} />}
              </span>
            </Feld>
            {datum && uhrzeit && (
              <Feld titel="Erinnerung">
                <select aria-label="Erinnerung" value={erinnerung} onChange={(e) => setErinnerung(Number(e.target.value))}>
                  {ERINNERUNGEN.map((e) => (
                    <option key={e.minuten} value={e.minuten}>
                      {e.text}
                    </option>
                  ))}
                  {!ERINNERUNGEN.some((e) => e.minuten === erinnerung) && (
                    <option value={erinnerung}>{erinnerung} Minuten vorher</option>
                  )}
                </select>
              </Feld>
            )}
          </div>

          <Feld titel="Priorität">
            <div className="blatt-segment" role="group" aria-label="Priorität">
              {PRIOS.map((p) => (
                <button
                  key={p.wert}
                  type="button"
                  className={klassen(prioritaet === p.wert && 'an', `prio-${p.wert}`)}
                  aria-pressed={prioritaet === p.wert}
                  onClick={() => setPrioritaet(prioritaet === p.wert ? null : p.wert)}
                >
                  {p.text}
                </button>
              ))}
            </div>
          </Feld>

          {notiz && !a?.erledigt && (
            <Feld titel="Stand">
              <div className="blatt-segment" role="group" aria-label="Stand">
                {(['offen', 'in_arbeit'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={klassen(stand === s && 'an')}
                    aria-pressed={stand === s}
                    onClick={() => setStand(s)}
                  >
                    {s === 'offen' ? 'offen' : 'in Arbeit'}
                  </button>
                ))}
              </div>
            </Feld>
          )}

          <div className="blatt-zwei">
            <Feld titel="Liste">
              <select aria-label="Liste" value={liste} onChange={(e) => setListe(e.target.value)}>
                {baum.map(({ liste: l, tiefe }) => (
                  <option key={l.id} value={l.id}>
                    {' '.repeat(tiefe)}
                    {l.name}
                  </option>
                ))}
              </select>
            </Feld>
            <Feld titel="Wiederholung">
              <select
                aria-label="Wiederholung"
                value={!wiederholung ? 'keine' : (schnellwert ?? 'eigene')}
                onChange={(e) => {
                  const wert = e.target.value;
                  if (wert === 'keine') setWiederholung(null);
                  else if (wert === 'benutzerdefiniert' || wert === 'eigene') setEigene(true);
                  else {
                    setWiederholung(ausSchnellwert(wert as Schnellwert, bezug));
                    if (!datum) setDatum(heute);
                  }
                }}
              >
                <option value="keine">Keine</option>
                {SCHNELLWERTE.map((s) => (
                  <option key={s.wert} value={s.wert}>
                    {s.text}
                  </option>
                ))}
                {wiederholung && !schnellwert && <option value="eigene">{wiederholungKurz(wiederholung)}</option>}
                <option value="benutzerdefiniert">Benutzerdefiniert …</option>
              </select>
            </Feld>
          </div>
          {wiederholung && (
            <p className="hinweis klein">
              {wiederholungKurz(wiederholung)}
              {endeKurz(wiederholung.ende) && ` · ${endeKurz(wiederholung.ende)}`}
            </p>
          )}

          {notiz && a?.erledigt && (
            <p className="hinweis klein blatt-erledigt">
              Erledigt{a.erledigt_am ? ` ${formatStempel(a.erledigt_am, heute)}` : ''}.{' '}
              <button
                type="button"
                className="textknopf"
                onClick={() => {
                  setzeErledigt(notiz.id, false);
                  onSchliessen();
                }}
              >
                Wieder öffnen
              </button>
            </p>
          )}
        </div>

        <div className="dialog-knoepfe blatt-knoepfe">
          {notiz && (
            <button
              type="button"
              className="knopf gefahr blatt-loeschen"
              onClick={() => setFragLoeschen(true)}
            >
              Löschen
            </button>
          )}
          <button type="button" className="knopf" onClick={onSchliessen}>
            Abbrechen
          </button>
          <button type="submit" className="knopf haupt">
            {notiz ? 'Speichern' : 'Anlegen'}
          </button>
        </div>
      </form>

      {eigene && (
        <WiederholungDialog
          start={wiederholung ?? ausSchnellwert('woechentlich', bezug)}
          bezug={bezug}
          onFertig={(neu) => {
            setEigene(false);
            if (neu) {
              setWiederholung(neu);
              if (!datum) setDatum(heute);
            }
          }}
        />
      )}
      {fragLoeschen && notiz && (
        <BestaetigungsDialog
          titel="In den Papierkorb?"
          text="Das To-do kommt in den Papierkorb. Dort kannst du es 30 Tage lang wiederherstellen."
          knopf="In den Papierkorb"
          onFertig={(ja) => {
            setFragLoeschen(false);
            if (ja) {
              loescheNotiz(notiz.id);
              onSchliessen();
            }
          }}
        />
      )}
    </Dialog>
  );
}

/**
 * „×“ zum Leeren eines Datums- oder Uhrzeitfelds. Nötig, weil „Zurücksetzen“ im Datumsrad des
 * iPhones auf den Wert beim Öffnen zurückspringt statt auf „leer“ (README Abschnitt 9, Prüfliste).
 */
function Leeren({ beschriftung, onLeeren }: { beschriftung: string; onLeeren: () => void }) {
  return (
    <button type="button" className="blatt-leeren" aria-label={beschriftung} title={beschriftung} onClick={onLeeren}>
      ×
    </button>
  );
}

function Feld({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <div className="blatt-feld">
      <div className="blatt-titel">{titel}</div>
      {children}
    </div>
  );
}
