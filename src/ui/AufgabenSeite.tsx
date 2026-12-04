/**
 * Sammelansicht „Alle Aufgaben“ im Design „Planer“: oben Filter-Chips (Alle, Überfällig, Heute,
 * In Arbeit, Hoch), darunter die offenen Aufgaben als Zweier-Raster nach Monaten wie in einem Taschenkalender,
 * Aufgaben ohne Datum am Ende. Der Filter steht in der Adresse (#/aufgaben/heute).
 * Darunter Chips je Liste (nur auf dieser Seite gemerkt) und „Neu“, das das Eingabe-Blatt öffnet.
 */
import { useMemo, useState } from 'react';
import { useZustand } from '../db/speicher';
import {
  AUFGABEN_FILTER,
  gruppiereNachMonat,
  offeneAufgaben,
  passtZuFilter,
  type AufgabenFilter,
} from '../logik/aufgaben';
import { herkunftText } from '../logik/tagebuch';
import { lokalesDatum } from '../logik/zeit';
import { AufgabenBlatt } from './AufgabenBlatt';
import { Kopfzeile, klassen } from './Bausteine';
import { adresse } from './router';
import { AufgabenZeile } from './Start';
import { Flagge, Plus } from './Symbole';
import { EINGANG_ID } from '../modell/typen';

const CHIP_TEXT: Record<AufgabenFilter, string> = {
  alle: 'Alle',
  ueberfaellig: 'Überfällig',
  heute: 'Heute',
  arbeit: 'In Arbeit',
  hoch: 'Hoch',
};

export function AufgabenSeite({ filter }: { filter: AufgabenFilter }) {
  const z = useZustand();
  const heute = lokalesDatum();
  const alleOffenen = useMemo(() => offeneAufgaben(z.notizen.values()), [z]);
  const [liste, setListe] = useState<string | null>(null);
  const [neu, setNeu] = useState(false);

  // Listen, in denen offene Aufgaben liegen (Variante 1: Liste = Kategorie), nach Name sortiert
  const listen = useMemo(() => {
    const zaehler = new Map<string, number>();
    for (const n of alleOffenen) zaehler.set(n.liste_id, (zaehler.get(n.liste_id) ?? 0) + 1);
    return [...zaehler]
      .map(([id, anzahl]) => ({ id, anzahl, name: z.listen.get(id)?.name ?? '?' }))
      .sort((a, b) => a.name.localeCompare(b.name, 'de'));
  }, [alleOffenen, z]);
  const gewaehlt = liste !== null && listen.some((l) => l.id === liste) ? liste : null;

  const offen = gewaehlt ? alleOffenen.filter((n) => n.liste_id === gewaehlt) : alleOffenen;
  const anzahl = (f: AufgabenFilter) => offen.filter((n) => passtZuFilter(n, f, heute)).length;
  const gruppen = gruppiereNachMonat(
    offen.filter((n) => passtZuFilter(n, filter, heute)),
    heute,
  );

  return (
    <div className="seite">
      <Kopfzeile
        zurueck={{ seite: 'start' }}
        titel={<h1>Aufgaben</h1>}
        rechts={
          <button className="knopf mit-symbol" aria-haspopup="dialog" onClick={() => setNeu(true)}>
            <Plus /> Neu
          </button>
        }
      />
      {neu && <AufgabenBlatt liste_id={gewaehlt ?? EINGANG_ID} onSchliessen={() => setNeu(false)} />}
      {listen.length > 1 && (
        <nav className="filterchips listenchips" aria-label="Nach Liste filtern">
          {listen.map((l) => (
            <button
              key={l.id}
              className={klassen('filterchip', l.id === gewaehlt && 'an')}
              aria-pressed={l.id === gewaehlt}
              onClick={() => setListe(l.id === gewaehlt ? null : l.id)}
            >
              {l.name} <span className="anzahl">{l.anzahl}</span>
            </button>
          ))}
        </nav>
      )}
      {offen.length > 0 && (
        <nav className="filterchips" aria-label="Aufgaben filtern">
          {AUFGABEN_FILTER.map((f) => {
            const n = anzahl(f);
            if (n === 0 && f !== 'alle' && f !== filter) return null;
            return (
              <a
                key={f}
                className={klassen('filterchip', `filter-${f}`, f === filter && 'an')}
                href={adresse({ seite: 'aufgaben', filter: f })}
                aria-current={f === filter ? 'page' : undefined}
              >
                {f === 'hoch' && <Flagge />}
                {CHIP_TEXT[f]} <span className="anzahl">{n}</span>
              </a>
            );
          })}
        </nav>
      )}
      {offen.length === 0 && <p className="hinweis leer">Keine offenen Aufgaben.</p>}
      {offen.length > 0 && gruppen.length === 0 && <p className="hinweis leer">Nichts in diesem Filter.</p>}
      {gruppen.map((g) => (
        <section key={g.titel} className="planer-gruppe">
          <h2 className="etikett">
            {g.titel}
            {g.ohneDatum && ` · ${g.aufgaben.length}`}
          </h2>
          <div className="aufgabenraster">
            {g.aufgaben.map((notiz) => (
              <AufgabenZeile
                key={notiz.id}
                notiz={notiz}
                heute={heute}
                herkunft={herkunftText(notiz, z.listen, z.tagebuchtage.values())}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
