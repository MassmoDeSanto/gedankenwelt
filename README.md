# Gedankenwelt

Persönliche Notiz-App für kurze Gedanken, Aufgaben und längere Texte. Sie läuft als Web-App im Browser.

**Stand: 21. Dez 2026.** Gebaut sind Phasen 1–4 (Schreiben, Suche, Listen, Google-Drive-Abgleich, Erinnerungen über den Google Kalender, wiederkehrende Aufgaben, Import aus Apple Notizen), dazu To-do-Feld mit Eingabe-Blatt (Abschnitte 11 und 16), Notizen mit Namen (12), Tagebuch (13), Design „Planer“ (14) und die Härtung aus Phase 6 (15). Laptop und iPhone sind mit dem echten Google verbunden und geprüft (Abschnitt 9, Teil 1). **Noch offen:** der Import der echten Apple-Notizen (Abschnitt 9, Teil 2). Ältere Abschnitte beschreiben den Stand zur Zeit ihres Baus; was sich später geändert hat, steht in den neueren Abschnitten.

---

## 1. Einmalig einrichten

Du brauchst **Node.js**. Das ist das Programm, das die Entwicklungswerkzeuge (Starten, Testen, Bauen) ausführt. Die App selbst läuft danach im Browser.

> Auf diesem Laptop ist Node.js bereits installiert (15. Nov 2026, Version 26 über `nvm`). Die folgenden zwei Befehle brauchst du nur auf einem neuen Rechner.

Ein **Terminal** öffnest du mit `Strg` + `Alt` + `T`.

**Schritt 1: nvm installieren.** `nvm` ist ein kleiner Verwalter für Node.js-Versionen. Er installiert alles in deinen Benutzerordner (`~/.nvm`) und braucht kein Admin-Passwort.

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
```

**Schritt 2: Node.js installieren.** Der erste Teil lädt `nvm` in das offene Terminal, der zweite installiert die aktuelle Langzeit-Version (LTS) von Node.js.

```bash
source ~/.nvm/nvm.sh && nvm install --lts
```

**Prüfen:** Dieser Befehl zeigt die Versionsnummer, z. B. `v26.13.1`.

```bash
node --version
```

Erscheint „Kommando nicht gefunden“, schließe das Terminal und öffne ein neues.

---

## 2. Projekt starten

**In den Projektordner wechseln** (`cd` = „change directory“, Ordner wechseln):

```bash
cd ~/Dokumente/Claude/gedankenwelt
```

**Bausteine herunterladen.** `npm` gehört zu Node.js und lädt alle Bibliotheken, die in `package.json` stehen, in den Ordner `node_modules`. Das ist nur beim ersten Mal nötig – und immer dann, wenn sich `package.json` geändert hat.

```bash
npm install
```

**App starten.** Das startet einen kleinen lokalen Webserver, der nur auf deinem Laptop erreichbar ist.

```bash
npm run dev
```

Im Terminal steht dann eine Adresse, normalerweise `http://localhost:5173`. Öffne sie in **Chrome**. Änderungen am Code erscheinen sofort im Browser.

**Beenden:** im Terminal `Strg` + `C` drücken.

### Gleich ausprobieren

Zahnrad oben rechts → **Einstellungen** → **Beispieldaten laden**. Danach findest du Listen, Unterlisten, Tags und Aufgaben in der Gedankenwelt.

---

## 3. Tests laufen lassen

Tests sind kleine Programme, die automatisch prüfen, ob die wichtigen Regeln noch stimmen (Absatz-Zerlegung, Markdown-Format, Suche, Gedanke des Tages, Papierkorb, ZIP).

**Alle Tests einmal ausführen:**

```bash
npm test
```

Am Ende sollte stehen: `Test Files  14 passed (14)` und `Tests  292 passed (292)`.

**Typen prüfen.** Kontrolliert, ob im Code alles zusammenpasst, ohne ihn auszuführen. Keine Ausgabe heißt: alles in Ordnung.

```bash
npm run pruefen
```

**Fertige Version bauen** (so, wie sie später veröffentlicht wird; das Ergebnis liegt im Ordner `dist`):

```bash
npm run build
```

**Gebaute Version ansehen** (inklusive Offline-Betrieb). Sie läuft unter einer anderen Adresse (`http://localhost:4173`) und hat deshalb ihre eigenen, getrennten Daten.

```bash
npm run preview
```

---

## 4. So bedienst du die App

**Schreiben in einer Liste**

| Taste | Wirkung |
|---|---|
| 1× Enter | neue Zeile in derselben Notiz |
| 2× Enter (oder öfter) | neue Notiz darunter |
| Rücktaste am Anfang einer Notiz | mit der Notiz darüber zusammenführen |
| Entf am Ende einer Notiz | die Notiz darunter anhängen |
| Pfeil hoch / runter am Rand | zur Notiz davor / danach |
| `#` | Tag-Dropdown (Pfeiltasten, Enter wählt, Esc schließt) |
| `[ ] ` am Anfang | macht die Notiz zur Aufgabe, `[x] ` zu einer erledigten |
| `**fett**`, `*kursiv*`, `` `Code` ``, `- Punkt`, `[Text](Adresse)` | wird schön dargestellt, sobald du die Notiz verlässt |

Fährst du mit der Maus über eine Notiz (oder klickst hinein), erscheinen rechts unter dem Text kleine Knöpfe: Tag einfügen, Aufgabe an/aus, Fälligkeit, Verschieben nach …, Papierkorb. Links erscheint ein Griff aus sechs Punkten zum Umsortieren per Ziehen.

**Aufgaben:** Unter jeder Aufgabe steht ein kleiner Knopf: „Termin“ (wenn noch kein Datum gesetzt ist) oder die Fälligkeit. Er öffnet das Aufgaben-Menü mit Datum, Uhrzeit, Erinnerung und Wiederholung. Hakst du eine wiederkehrende Aufgabe ab, springt sie auf ihre nächste Fälligkeit; unten erscheint für einige Sekunden „Nächstes Mal: …“ mit „Rückgängig“.

**Listen:** In einer geöffneten Liste oben rechts auf `…` klicken: Unterliste anlegen, umbenennen, verschieben, anheften, „Gedanke des Tages“ an/aus/erben, löschen.

**Suche:** Suchfeld auf der Startseite. Das Trichter-Symbol öffnet die Filter (Liste, Tags, Datum, Aufgaben). Ein Klick auf einen Treffer springt zur Notiz.

**Wo liegen meine Daten?** In der Datenbank deines Browsers (IndexedDB), getrennt je Browser und Adresse. Wenn du die Website-Daten von `localhost` in Chrome löschst, sind die Notizen weg. Mach deshalb ab und zu einen **Export als ZIP** (Einstellungen).

---

## 5. Stand

### Fertig (Phase 1)

- Datenmodell mit allen Feldern, auch für spätere Phasen (`wiederholung`, `kalender_event_id`, `verweise` bleiben leer)
- Schreiben mit Absatz-Regel, automatischem Erstelldatum, Teilen und Zusammenführen
- Tags: Dropdown über `#` und Tag-Knopf, sortiert nach Häufigkeit, filtert beim Tippen, neue Tags anlegbar
- Listen: Eingang (fest), beliebig tiefe Unterlisten, anlegen, umbenennen, verschieben, anheften, Tagesgedanke-Schalter, löschen
- Aufgaben: `[ ]` oder Kästchen-Knopf, abhaken, Fälligkeit mit Datum und optionaler Uhrzeit
- Suche: fehlertolerant, Wortanfang, Hervorhebung, alle Filter
- Startseite: Suchfeld, Gedanke des Tages, To-do-Box mit Sammelansicht, großer Gedankenwelt-Knopf (die To-do-Box ist seit dem 4. Dez 2026 durch das Aufgaben-Raster mit Eingabe-Blatt ersetzt, Abschnitt 16)
- Gedankenwelt und Listenansicht mit Kacheln und Unterkacheln, Notizen umsortieren und verschieben
- Design „Nachtlabor“, dunkel als Standard, heller Modus umschaltbar, Schriften lokal eingebunden (seit 23. Nov 2026 abgelöst durch „Planer“, Abschnitt 14)
- Papierkorb: 30 Tage, Wiederherstellen, Leeren
- Markdown-Format als „Export als ZIP“ und „Import aus ZIP“
- Beispieldaten
- PWA-Grundgerüst (Offline-Zwischenspeicher wird beim Bauen erzeugt)
- Markdown light in der Anzeige: `**fett**`, `*kursiv*`, `` `Code` ``, Links und Aufzählungen mit `-`. Beim Bearbeiten sieht man den Rohtext.
- 292 automatische Tests (Phase 1 bis 4)

### Geprüft und nicht geprüft

- **Geprüft:** Alle Tests bestehen. Im eingebauten Browser der Claude-App (Chromium, dieselbe Technik wie Chrome) habe ich durchgespielt: Schreiben, 4× Enter, Teilen, Zusammenführen, Tag-Dropdown, `[ ]`, Suche mit Tippfehler, Sprung zum Treffer, Neuladen, Umsortieren, Verschieben, Papierkorb, Export und Import, heller Modus, Handy-Breite.
- **Nicht geprüft:** dein echtes Chrome, Safari und das iPhone. Die Installation als App und der Offline-Betrieb sind nur gebaut, nicht ausprobiert (das gehört zu Phase 2).

### Bewusst offen

- Google Drive, iPhone, wiederkehrende Aufgaben und Erinnerungen sind inzwischen gebaut: siehe Abschnitte 7 und 8
- Import aus Apple Notizen ist inzwischen gebaut: siehe Abschnitt 10
- `[[ ]]`-Links – Phase 5; KI – später
- Listen lassen sich noch nicht per Ziehen umsortieren (nur Notizen). Neue Listen kommen ans Ende.
- Das App-Symbol gibt es nur als SVG. Das iPhone braucht zusätzlich PNG-Dateien – Phase 2.
- Nach 30 Tagen wird Gelöschtes wirklich entfernt. Für den Drive-Abgleich muss Phase 2 klären, wie ein zweites Gerät davon erfährt.
- `npm install` meldet 6 Sicherheitshinweise (2 niedrig, 4 mittel). Sie betreffen nur Werkzeuge, die beim Bauen laufen (über `vite-plugin-pwa`), nicht die App im Browser: `npm audit --omit=dev` meldet 0. Nicht behoben, weil die angebotene Korrektur eine ältere Version des Werkzeugs erzwingen würde.

### Entscheidungen

| Entscheidung | Grund |
|---|---|
| **React** statt Svelte | Am weitesten verbreitet; ausgereifte Bausteine für Ziehen-und-Ablegen (`dnd-kit`, funktioniert auch per Finger). |
| KONZEPT.md und PHASE-1.md liegen **nicht** im Repo | Sie bleiben in `~/Dokumente/Claude/ideen/Gedankenwelt/`, weil `ideen/` nie in ein Git-Repo kopiert werden soll. `CLAUDE.md` verweist darauf. |
| Jede Notiz ist ein eigenes Textfeld | So bleiben IDs und Erstelldaten beim Teilen und Zusammenführen eindeutig. Ein einziges großes Textfeld hätte die Zuordnung erraten müssen. |
| Zeitstempel in **Weltzeit mit Sekunden** (`2026-03-12T20:04:11Z`) | Abweichung vom Beispiel im Konzept (Ortszeit mit Minuten). „Neuere Fassung gewinnt“ braucht beim Abgleich genaue, eindeutige Zeiten. Angezeigt wird in Ortszeit. Fälligkeiten bleiben Ortszeit (`2026-11-20T18:00`). |
| `pos:` im Metadaten-Kommentar | Die Reihenfolge muss beim Abgleich je Notiz zusammenführbar sein. Fehlt `pos:`, gilt die Reihenfolge in der Datei. |
| Listendateien enthalten zusätzlich `position`, `erstellt`, `geaendert` | Nötig, damit Hin- und Rückumwandlung exakt dieselben Daten ergibt. |
| `[ ]` steht nur in der Datei, nicht im gespeicherten Text | In der App ist die Aufgabe ein Kästchen; die Suche findet den reinen Text. |
| Tags werden klein geschrieben geführt | `#Idee` und `#idee` sind derselbe Tag. Im Text bleibt die Schreibweise, wie getippt. |
| Eingang hat eine feste ID | Auf jedem Gerät dieselbe Liste; kann nicht gelöscht, umbenannt oder verschoben werden. |
| Liste löschen = alles darin mitlöschen | Unterlisten und Notizen bekommen denselben Lösch-Zeitpunkt und kommen beim Wiederherstellen gemeinsam zurück. |
| Zusammenführen legt die untere Notiz in den Papierkorb | So steht es im Konzept. Ihr Text ist danach doppelt vorhanden: in der oberen Notiz und im Papierkorb. |
| Leer getippte Notiz → Papierkorb mit altem Text | Wer versehentlich alles löscht, findet den Text von vorher im Papierkorb. |
| Gedanke des Tages zeigt keine Aufgaben | „Müll rausbringen“ ist kein Gedanke. |
| Import **ersetzt** alle Daten | Entspricht Phase 2: Der lokale Bestand wird vollständig aus den Dateien aufgebaut. Vorher wird nachgefragt. |
| Dateien ohne Metadaten werden trotzdem gelesen | Von Hand in Drive ergänzte Absätze bekommen eine neue ID und das aktuelle Datum. |
| Alle Notizen im Arbeitsspeicher, Datenbank als Sicherung | Dadurch ist die Suche schnell (Test: unter 100 ms bei 20.000 Notizen). |

---

## 6. Aufbau des Codes

| Ordner | Inhalt |
|---|---|
| `src/modell/` | Datentypen (Notiz, Liste) und ID-Erzeugung |
| `src/logik/` | Regeln ohne Oberfläche und ohne Datenbank, mit Tests (`*.test.ts`) |
| `src/logik/abgleich/` | Abgleich mit Google Drive: Zusammenführen, Abgleich-Runde, simuliertes Drive für Tests |
| `src/logik/kalender/` | Erinnerungen: Aufgaben → Termine, simulierter Kalender für Tests |
| `src/logik/import/` | Import aus Apple Notizen: Kopf lesen, bereinigen, zerlegen, Marker-Tabelle, erfundene Testdateien |
| `src/db/` | Speicherung im Browser, alle Daten-Änderungen, Anbindung an Google (Anmeldung, Drive, Kalender), Diagnose-Bericht, Beispieldaten |
| `src/ui/` | Oberfläche (React-Komponenten) und `stil.css` |
| `e2e/` | Ende-zu-Ende-Tests mit Playwright (Chromium und WebKit), Abschnitt 15 |
| `public/` | Symbole der App und Startbilder fürs iPhone |
| `werkzeuge/` | `symbole.py` erzeugt Symbole und Startbilder (nur nötig, wenn sich das Symbol ändert); `kontraste.mjs` prüft die Farben auf Lesbarkeit (WCAG AA) |

Phase 2 kann `src/logik/markdown.ts` unverändert für Google Drive benutzen: Es wandelt den Datenbestand in Dateien (Pfad + Text) um und zurück.

---

## 7. Phase 2: Google Drive und iPhone

### Was schon da ist

- **Abgleich-Kern** (`src/logik/abgleich/`), geprüft gegen ein simuliertes Drive mit 28 Tests: zwei Geräte offline, dieselbe Notiz auf beiden geändert, Löschen gegen Bearbeiten, Umbenennen und Verschieben ohne doppelte Dateien, Abbruch an jeder einzelnen Stelle des Hochladens, von Hand in Drive ergänzter Text, Papierkorb nach 30 Tagen.
- **Anschluss an die App:** Warteschlange in der Browser-Datenbank, automatischer Abgleich (beim Öffnen, beim Zurückkehren in die App, wenn das Netz zurückkommt, vier Sekunden nach einer Änderung, alle zwei Minuten), Status-Symbol, erstes Verbinden mit automatischer Sicherung und der Frage nach den Beispieldaten, „Lokale Daten neu aus Drive laden“, „Verbindung trennen“.
- **Anmeldung bei Google** mit stillem Erneuern; Testseite unter Einstellungen → Google Drive → Diagnose.
- **Automatische Veröffentlichung** auf GitHub Pages bei jedem Push (`.github/workflows/veroeffentlichen.yml`).
- **Updates:** Eine neue Version der App wird still übernommen, sobald die App in den Hintergrund geht.
- **iPhone:** App-Symbol und Startbilder als PNG, Darstellung ohne Browserleiste, dunkle Statusleiste, Ränder für Notch und Home-Leiste, größere Tippflächen, Tag-Dropdown mit hohen Zeilen, Platz unter der letzten Notiz für die Tastatur. Die App bittet den Browser um dauerhaften Speicher.

### Geprüft und nicht geprüft

- **Geprüft:** alle Tests; dazu im Browser der ganze Ablauf mit einem simulierten Drive (erstes Verbinden, Beispieldaten löschen, Sicherung, Warteschlange, automatischer Abgleich, Neuaufbau, Status-Symbol).
- **Nicht geprüft:** alles, was das echte Google braucht – die Anmeldung und die Datei `src/db/googleDrive.ts` (die Übersetzung in Googles Schnittstelle). Das geht erst mit deiner Client-ID. Rechne damit, dass beim ersten echten Versuch noch etwas nachzubessern ist.
- **Nicht geprüft:** alles am echten iPhone. Die Handy-Darstellung habe ich nur in einer auf Handy-Breite verkleinerten Vorschau am Laptop gesehen. Ob Startbild, Statusleiste, Tastatur und das Schreiben mit der iOS-Tastatur stimmen, zeigt erst dein Gerät.


### Wie die Anmeldung funktioniert – und ihre Grenze

Die App hat keinen eigenen Server. Google gibt einer reinen Browser-App nur einen Zugangsschlüssel, der etwa eine Stunde gilt, und nichts, womit sie ihn unbemerkt verlängern könnte ([Googles Beschreibung](https://developers.google.com/identity/oauth2/web/guides/use-token-model), Stand 15. Nov 2026). Eine echte Dauer-Anmeldung gibt es nur mit eigenem Server. Das lässt sich nicht umgehen.

Die App holt sich deshalb selbst einen neuen Schlüssel:

- **Weiterleitung, still:** Die App springt kurz zu Google und zurück, ohne dass du etwas tippen musst. Das klappt, solange du im Browser bzw. in der installierten App noch bei Google angemeldet bist. Google beschreibt diesen Weg, rät aber eher zum Pop-up, weil der Schlüssel dabei kurz in der Adresse steht ([Quelle](https://developers.google.com/identity/protocols/oauth2/javascript-implicit-flow)). Die App entfernt ihn sofort wieder aus der Adresse.
- **Rückfall:** Klappt das stille Erneuern nicht, zeigt die App „Neu anmelden“. Ein Tipp genügt dann meist, ohne Passwort.

In beiden Fällen arbeitet die App offline weiter. Es geht nichts verloren.

Ob das stille Erneuern auf deinem iPhone in der installierten App funktioniert, ist **nicht geprüft**. Erfahrungsberichte dazu sind uneinheitlich. Deshalb gibt es die Testseite.

### Google Cloud einrichten (machst du selbst, einmalig – für Drive und Kalender zusammen)

Diese Schritte stammen aus Googles Anleitungen ([Zustimmungsbildschirm](https://developers.google.com/workspace/guides/configure-oauth-consent), [Zugangsdaten](https://developers.google.com/workspace/guides/create-credentials), Stand 15. Nov 2026). Ich konnte sie nicht selbst durchklicken. Die Menüs können auf Deutsch etwas anders heißen.

1. **Projekt anlegen.** Öffne <https://console.cloud.google.com> und melde dich mit dem Google-Konto an, in dessen Drive die Notizen liegen sollen. Oben in der Leiste auf die Projektauswahl klicken → **Neues Projekt** → Name `Gedankenwelt` → **Erstellen**. Danach dieses Projekt auswählen.
2. **Beide Schnittstellen einschalten.** Menü → **APIs & Dienste** → **Bibliothek** → nach `Google Drive API` suchen → **Aktivieren**. Danach genauso `Google Calendar API` suchen → **Aktivieren**. (Drive für den Abgleich, Calendar für die Erinnerungen.)
3. **Zustimmungsbildschirm einrichten.** Menü → **Google Auth Platform** → **Branding** → **Erste Schritte** (Get started).
   - App-Name: `Gedankenwelt`, Support-E-Mail: deine Adresse → **Weiter**
   - Zielgruppe (Audience): **Extern** → **Weiter**
   - Kontakt-E-Mail: deine Adresse → **Weiter**
   - Richtlinie bestätigen → **Weiter** → **Erstellen**
4. **Dich selbst als Testnutzer eintragen.** **Google Auth Platform** → **Zielgruppe** (Audience) → unter **Testnutzer** auf **Nutzer hinzufügen** → deine Google-Adresse → **Speichern**. Damit bist du der einzige, der die App benutzen darf.
5. **Beide Berechtigungen festlegen.** **Google Auth Platform** → **Datenzugriff** (Data Access) → **Bereiche hinzufügen oder entfernen** → diese zwei ankreuzen → **Speichern**:
   - `…/auth/drive.file` – nur Dateien, die die App selbst angelegt hat. Deinen übrigen Drive sieht sie nicht.
   - `…/auth/calendar.app.created` – nur Kalender, die die App selbst angelegt hat, und deren Termine. Deine übrigen Kalender kann sie weder lesen noch ändern.

   Findest du die zweite nicht in der Liste, trage sie unten im Feld für manuelle Bereiche vollständig ein: `https://www.googleapis.com/auth/calendar.app.created`. Die Kalender-Berechtigung fragt die App erst an, wenn du „Erinnerungen aktivieren“ tippst.
6. **Client anlegen.** **Google Auth Platform** → **Clients** → **Client erstellen** → Anwendungstyp **Webanwendung**, Name `Gedankenwelt Web`.
   - Unter **Autorisierte JavaScript-Quellen** zwei Einträge:
     `http://localhost:5173` und `https://massmodesanto.github.io`
   - Unter **Autorisierte Weiterleitungs-URIs** zwei Einträge, jeweils **mit** Schrägstrich am Ende:
     `http://localhost:5173/` und `https://massmodesanto.github.io/gedankenwelt/`
   - **Erstellen**
7. **Client-ID kopieren.** Sie sieht aus wie `1234567890-abc….apps.googleusercontent.com`. Trage sie in `src/konfig.ts` bei `GOOGLE_CLIENT_ID` ein (zwischen die Anführungszeichen) – oder gib sie Claude, dann erledigt er das. Die Client-ID ist kein Geheimnis. Ein „Client-Secret“ brauchst du nicht und sollst du nirgends eintragen.

**Der Hinweis „App nicht überprüft“.** Bei der ersten Anmeldung kann Google warnen, die App sei nicht überprüft. Das heißt nur: Google hat diese App nicht für die Öffentlichkeit geprüft. Das ist hier richtig so, denn du hast sie selbst gebaut und bist der einzige Nutzer. Klicke auf **Erweitert** → **Weiter zu Gedankenwelt**.

**Falls du dich jede Woche neu bestätigen musst:** Im Status „Test“ lässt Google Zustimmungen nach Erfahrungsberichten nach 7 Tagen verfallen. Das habe ich in Googles eigener Dokumentation nicht bestätigt gefunden. Abhilfe laut diesen Berichten: unter **Zielgruppe** auf **App veröffentlichen** klicken. Sag mir Bescheid, wenn das auftritt, bevor du es umstellst.

### GitHub und Veröffentlichung

Das Repository `gedankenwelt` wird öffentlich, weil GitHub Pages mit einem kostenlosen Konto nur so funktioniert. Im Code liegen keine Notizen und keine Geheimnisse; deine Notizen liegen nur in deinem Browser und später in deinem Google Drive.

Die App ist danach unter <https://massmodesanto.github.io/gedankenwelt/> erreichbar. Die Adresse steht auch auf GitHub im Repository unter **Settings** → **Pages**.

Nach einer Änderung am Code veröffentlichst du so:

`git add` merkt die geänderten Dateien vor:

```bash
git add .
```

`git commit` speichert sie als Zwischenstand mit einer kurzen Beschreibung:

```bash
git commit -m "Kurz, was geändert wurde"
```

`git push` lädt den Zwischenstand zu GitHub hoch. GitHub lässt dann die Tests laufen und veröffentlicht die neue Version automatisch (dauert ein bis zwei Minuten; den Fortschritt siehst du im Repository unter **Actions**):

```bash
git push
```

### iPhone

1. In **Safari** die Adresse <https://massmodesanto.github.io/gedankenwelt/> öffnen.
2. Unten auf **Teilen** (Quadrat mit Pfeil) → **Zum Home-Bildschirm** → **Hinzufügen**.
3. Die App vom Home-Bildschirm öffnen → Zahnrad → **Google Drive** → **Mit Google verbinden**.

Wichtig: Die App auf dem Home-Bildschirm hat einen eigenen Speicher, getrennt von Safari ([Apple, WWDC 2023](https://developer.apple.com/videos/play/wwdc2023/10120/)). Melde dich deshalb in der installierten App an, nicht vorher in Safari.

Die ganze Einrichtung am iPhone, Schritt für Schritt, und die Prüfliste zum Abhaken stehen in Abschnitt 9, „Einrichtungstag“.

### Anmeldung testen (Laptop und iPhone)

Unter Einstellungen → Google Drive:

1. **Mit Google verbinden** → bei Google anmelden und zustimmen → du landest wieder in der App, Status „Angemeldet“.
2. **Drive-Zugriff prüfen** → es sollte „Drive-Zugriff klappt“ erscheinen.
3. **Still erneuern** → die App springt kurz weg und zurück. Im Protokoll sollte „Still erneuert – ohne Eingabe“ stehen.
4. **Per Pop-up anmelden** → zum Vergleich der zweite Weg.

Am iPhone bitte alle vier Schritte in der installierten App ausprobieren, dann die App ganz schließen, nach über einer Stunde wieder öffnen und Schritt 3 wiederholen. Das Protokoll mit den Uhrzeiten zeigt, was geklappt hat.

### Abgleich einschalten

Nach dem Anmelden erscheint unter Einstellungen → Google Drive der Kasten **Abgleich einschalten**. Das machst du einmal pro Gerät.

1. Die App sichert zuerst den Stand dieses Geräts als ZIP (in der Browser-Datenbank; später unter „Sicherung vom ersten Verbinden“ herunterladbar).
2. Liegen noch Beispieldaten aus Phase 1 auf dem Gerät, fragt sie einmal, ob sie gelöscht werden sollen.
3. Ist dein Drive leer, wird der Stand hochgeladen. Liegen schon Daten dort (zweites Gerät), wird zusammengeführt.

**Reihenfolge für zwei Geräte:** erst am Laptop einschalten und warten, bis das Wolken-Symbol einen Haken zeigt. Danach am iPhone.

### Das Wolken-Symbol

Oben rechts, neben dem Zahnrad. Antippen zeigt eine Erklärung und „Jetzt abgleichen“.

| Symbol | Bedeutung |
|---|---|
| Wolke mit Haken, blass | alles abgeglichen |
| Wolke mit Pfeil | Änderungen warten oder der Abgleich läuft gerade |
| durchgestrichene Wolke | offline – du kannst normal weiterarbeiten |
| Wolke mit Ausrufezeichen, bernsteinfarben | „Neu anmelden“ nötig |
| Wolke mit Ausrufezeichen, rot | Fehler – Antippen zeigt, was los ist |

Ohne eingerichteten Abgleich ist kein Symbol zu sehen.

### Wenn etwas nicht abgleicht

1. **Symbol antippen.** Dort steht in einem Satz, was los ist.
2. **„Neu anmelden“** erscheint, wenn Google eine Eingabe braucht. Ein Tipp genügt meist. Bis dahin bleibt alles auf dem Gerät gespeichert.
3. **Offline:** nichts tun. Sobald das Netz zurück ist, gleicht die App von selbst ab.
4. **Roter Fehler, der bleibt:** „Jetzt abgleichen“ antippen. Hilft das nicht: Einstellungen → Google Drive → Diagnose → „Drive-Zugriff prüfen“. Die Meldung dort sagt, ob Google erreichbar ist.
5. **Ein Gerät zeigt etwas anderes als das andere:** auf beiden „Jetzt abgleichen“. Die App führt pro Notiz zusammen; es gewinnt die zuletzt geänderte Fassung. Das hängt an den Uhren der Geräte – sie sollten auf „automatisch“ stehen.
6. **Letzter Ausweg:** „Lokale Daten neu aus Drive laden“ wirft den Speicher dieses Geräts weg und baut ihn aus Drive neu auf. Vorher prüfen, dass nichts mehr auf den Abgleich wartet (die App warnt sonst).

Was die App **nie** tut: Dateien in Drive löschen oder leeren, wenn sie den Stand dort nicht vollständig laden konnte. Fehlt in Drive die Datei `_meta.json` (z. B. anderes Konto oder Ordner gelöscht), deutet sie nichts als „gelöscht“, sondern lädt den lokalen Stand neu hoch.

### Was du in Drive tun darfst – und was nicht

- **Text in einer Listendatei ändern oder ergänzen:** ja. Absätze ohne die Kommentarzeile `<!-- id:… -->` werden beim nächsten Abgleich zu neuen Notizen.
- **Einen Absatz samt Kommentarzeile löschen:** Die Notiz landet im Papierkorb der App (30 Tage wiederherstellbar).
- **Dateien verschieben oder umbenennen:** nein. Die App bringt sie an ihren Platz zurück. Listen verschiebst und benennst du in der App.
- **Neue Dateien anlegen:** Die App sieht sie nicht. Ihre Berechtigung (`drive.file`) umfasst nur Dateien, die sie selbst angelegt hat.
- **Die Dateien `_meta.json` und `_papierkorb.md`:** bitte nicht anfassen.

### Entscheidungen in Phase 2

| Entscheidung | Grund |
|---|---|
| Zusammenführen aus drei Ständen (lokal, Drive, letzter gemeinsamer Stand) | Nur so lässt sich unterscheiden, ob etwas auf einer Seite fehlt, weil es neu ist oder weil es dort gelöscht wurde. |
| Die Warteschlange merkt sich, *welche* Notizen und Listen geändert wurden; hochgeladen wird durch Vergleich der Stände | Ein unterbrochener Abgleich muss nichts „nachspielen“: Die nächste Runde stellt aus den Ständen dasselbe Ziel wieder her. Das prüfen die Abbruch-Tests an jeder einzelnen Stelle. |
| Dateien werden an der Listen-ID im Dateikopf erkannt, nicht am Namen | Umbenennen und Verschieben benennt bzw. verschiebt die Datei in Drive, statt sie neu anzulegen. |
| `eltern:` steht im Dateikopf | Der Ordner ist nur die Darstellung. Sonst würde ein unterbrochenes Verschieben beim nächsten Abgleich rückgängig gemacht. |
| Bei gleichem Zeitstempel gilt die Fassung aus Drive | So landen alle Geräte beim selben Ergebnis. |
| Notiz lebt, ihre Liste wurde woanders gelöscht → die Liste kommt zurück | „Löschen ist älter als die Bearbeitung“ soll die Notiz an ihrem Ort zurückbringen, nicht im Eingang abladen. |
| „Alle Daten löschen“ gibt es nur ohne Drive-Verbindung | Ein Fehlklick soll nie den Drive leeren. Verbunden gibt es stattdessen „Lokale Daten neu aus Drive laden“. |
| Sicherung vor dem ersten Verbinden liegt in der Browser-Datenbank | Ein automatischer Download wäre am iPhone ein störendes Fenster. Herunterladen geht jederzeit in den Einstellungen. |
| Stilles Erneuern nur beim Öffnen, beim Zurückkehren oder nach 30 Sekunden ohne Tastendruck | Die Seite springt dafür kurz zu Google. Das soll nie mitten im Tippen passieren. |
| Abgleich einschalten ist ein eigener Knopf | Anmelden allein soll noch nichts hochladen. |

### Einschränkungen

- **Keine Dauer-Anmeldung ohne Server** (siehe oben). Am iPhone ungetestet.
- **Zwischen „nachsehen, ob sich die Datei geändert hat“ und „schreiben“ liegt ein Sekundenbruchteil.** Schreiben beide Geräte exakt gleichzeitig, gewinnt das spätere; die andere Fassung liegt dann im Versionsverlauf von Google Drive. Beim nächsten Abgleich wird trotzdem wieder zusammengeführt.
- **„Neuere Fassung gewinnt“ vertraut den Uhren der Geräte.**
- **Leere Ordner räumt die App weg.** Hast du von Hand eine eigene Datei in einen Listen-Ordner gelegt, sieht die App sie nicht und könnte den Ordner in den Drive-Papierkorb legen (dort 30 Tage wiederherstellbar).

---

## 8. Phase 3: Wiederkehrende Aufgaben und Erinnerungen

### Was fertig ist

- **Wiederkehrende Aufgaben** (rein lokal, vollständig gebaut und geprüft): täglich, wöchentlich an einem oder mehreren Wochentagen, monatlich an einem Tag oder an einem Wochentag (z. B. erster Montag, letzter Freitag), jährlich – jeweils auch „alle n“. Zählweise „nach Kalender“ oder „ab Erledigung“. Ende: nie, an einem Datum oder nach n Mal.
- **Aufgaben-Menü** mit Datum, Uhrzeit, Erinnerung und Wiederholung (Schnellwerte und „Benutzerdefiniert …“ mit Vorschau der nächsten Termine).
- **Abhaken mit Rückmeldung** „Nächstes Mal: …“ und „Rückgängig“.
- **Anzeige:** Wiederholungs-Symbol mit Kurztext („jeden So“, „1. im Monat“), heute Fälliges in Bernstein, Überfälliges ruhig in Rot.
- **Erinnerungen über den Kalender:** ein Termin je offener Aufgabe mit Uhrzeit, in einem eigenen Kalender „Gedankenwelt“. Aktivieren, Deaktivieren, „Erinnerungen neu aufbauen“, Kalender-Selbsttest.
- **Anbindung an den echten Google Kalender** (`src/db/googleKalender.ts`).

### Geprüft und nicht geprüft

- **Geprüft mit Tests:** alle Wiederholungsregeln (38 Tests, u. a. der 31. in kurzen Monaten, 29. Februar, erster/letzter Wochentag, Überspringen verpasster Termine, Enddatum, „nach n Mal“, Zeitumstellung), das Dateiformat hin und zurück, der Kalender-Abgleich gegen den simulierten Kalender (19 Tests, u. a. Abbruch an jeder Stelle, zwei Geräte, im Kalender gelöschter Termin).
- **Geprüft im Browser** (lokale Entwicklungsversion, simulierter Kalender), wie im Auftrag verlangt:
  - „Wochenplanung“, jeden Sonntag 18:00: Nach dem Aktivieren steht der Termin im simulierten Kalender.
  - Abhaken: Die Aufgabe springt auf den nächsten Sonntag, derselbe Termin wandert mit.
  - Offline abhaken: Der Termin bleibt zunächst stehen. Sobald das Netz zurück ist, ist er verschoben – ein Termin, kein doppelter. (Offline habe ich im Browser per Skript nachgestellt, nicht über die Entwicklerwerkzeuge.)
  - Aufgabe mit Uhrzeit löschen: Termin verschwindet. Aus dem Papierkorb holen: Termin ist wieder da.
  - Zwei vor dem Aktivieren angelegte Aufgaben mit Uhrzeit wurden beim Aktivieren nachgetragen, die ohne Uhrzeit nicht.
  - Gebaute Version ohne Google-Verbindung: „Verfügbar, sobald Google verbunden ist“, Knopf gesperrt, kein Fehler. Der simulierte Kalender steckt nicht im veröffentlichten Paket.
  - Kalender-Selbsttest läuft gegen den simulierten Kalender durch.
  - Menü, Dialog und Aufgaben-Zeilen in der auf Handy-Breite verkleinerten Vorschau.
- **Nur mit nachgebauten Google-Antworten geprüft (17 Tests), nie gegen das echte Google:** die Anbindung an den Google Kalender. Geprüft ist, dass Anfragen richtig aufgebaut sind und Fehlerantworten richtig behandelt werden. Ob Google wirklich so antwortet wie dokumentiert, zeigt erst der Selbsttest nach der Einrichtung.
- **Gar nicht geprüft:** die Anfrage der Kalender-Berechtigung bei Google, Benachrichtigungen auf iPhone und Laptop, alles am echten iPhone.

### Format der Wiederholungsregeln

Regel, Erinnerung und Verlauf stehen im Metadaten-Kommentar unter der Aufgabe. Die Regel ist ein einziges Wort ohne Leerzeichen: erst die Art, dann Angaben mit `;` getrennt.

```
[ ] Wochenplanung
<!-- id:01… erstellt:… geaendert:… pos:2 faellig:2026-11-22T18:00 wiederholung:woechentlich;tage=SO;ab=faellig erinnerung:15 verlauf:2026-11-08T17:10:00Z,2026-11-15T17:55:12Z kalender:abc123 -->
```

| Regel | Schreibweise |
|---|---|
| keine Wiederholung | `wiederholung:keine` |
| täglich | `taeglich;ab=faellig` |
| alle 3 Tage | `taeglich;alle=3;ab=faellig` |
| jeden Montag und Donnerstag | `woechentlich;tage=MO,DO;ab=faellig` |
| alle 2 Wochen am Montag | `woechentlich;tage=MO;alle=2;ab=faellig` |
| werktags | `woechentlich;tage=MO,DI,MI,DO,FR;ab=faellig` |
| am 15. jedes Monats | `monatlich;tag=15;ab=faellig` |
| jeden Monatsersten | `monatlich;tag=1;ab=faellig` |
| erster Montag im Monat | `monatlich;am=1.MO;ab=faellig` |
| letzter Freitag im Monat | `monatlich;am=letzter.FR;ab=faellig` |
| jährlich am 15. März | `jaehrlich;datum=03-15;ab=faellig` |
| 3 Tage nach dem letzten Abhaken | `taeglich;alle=3;ab=erledigung` |
| … endet am 31. Januar 2027 | `…;ende=2027-01-31` |
| … noch 3 Mal | `…;noch=3` |

Weitere Angaben im Kommentar:

- `faellig:2026-11-22T18:00` – Ortszeit, ohne Uhrzeit nur das Datum.
- `erinnerung:15` – Minuten vor der Fälligkeit. Fehlt die Angabe, gilt „zur Uhrzeit“.
- `verlauf:…` – wann die Aufgabe abgehakt wurde (die letzten 12 Male, in Weltzeit, mit Komma getrennt).
- `kalender:…` – ID des Termins im Kalender.

Wochentage: `MO DI MI DO FR SA SO`. Gibt es einen Tag nicht (31. im Februar, 29. Februar außerhalb von Schaltjahren), gilt der letzte Tag des Monats.

### So verhalten sich Wiederholungen

- **Nach Kalender** (`ab=faellig`, Standard): Die Termine folgen dem Kalender, egal wann du abhakst. „Jeden Montag“ bleibt jeden Montag.
- **Ab Erledigung** (`ab=erledigung`): Der Abstand zählt ab dem Tag des Abhakens. Wochentage und Monatstage spielen dann keine Rolle, nur „alle n Tage, Wochen, Monate oder Jahre“.
- **Verpasste Termine werden übersprungen.** War „täglich“ einen Monat liegen geblieben, springt die Aufgabe beim Abhaken auf morgen, nicht auf gestern vor vier Wochen. Bei „alle 2 Wochen“ bleibt der Zwei-Wochen-Rhythmus erhalten.
- **Vorzeitig abgehakt** (vor der Fälligkeit): Es folgt der Termin nach der eigentlichen Fälligkeit.
- **Ende erreicht:** Die Aufgabe wird normal erledigt.
- **Uhrzeiten sind Ortszeit.** 9:00 bleibt nach der Zeitumstellung 9:00.

### So verhalten sich Erinnerungen

- Jede **offene Aufgabe mit Uhrzeit** hat genau einen Termin im Kalender „Gedankenwelt“: Titel = erste Zeile der Aufgabe ohne Tags, Dauer 15 Minuten, Zeitzone Europe/Berlin, Benachrichtigung laut Einstellung an der Aufgabe. In der Beschreibung stehen der Pfad und ein Link, der die App bei dieser Aufgabe öffnet.
- Aufgaben ohne Uhrzeit bekommen keinen Termin.
- **Wiederkehrende Aufgaben** sind keine Serie im Kalender, sondern immer nur der eine Termin der nächsten Fälligkeit. Nach dem Abhaken wandert er weiter.
- Abhaken, Löschen oder Uhrzeit entfernen löscht den Termin. Wiederherstellen aus dem Papierkorb legt ihn neu an, wenn er noch in der Zukunft liegt.
- **Die App ist die einzige Wahrheit – es gibt keinen Abgleich zurück.** Änderst du einen Termin direkt im Kalender, überschreibt die App ihn beim nächsten Abgleich wieder. Löschst du ihn dort, legt die App ihn neu an, solange die Aufgabe offen ist und in der Zukunft liegt. Eigene Termine, die du von Hand in den Kalender „Gedankenwelt“ einträgst, lässt die App in Ruhe.
- **Die Erinnerung lässt sich schon vorher einstellen.** Solange die Erinnerungen nicht aktiviert sind, steht im Menü „Erinnerungen sind noch nicht aktiviert“. Beim Aktivieren werden alle offenen Aufgaben mit Uhrzeit nachgetragen.
- Kalender-Änderungen laufen über dieselbe Warteschlange wie der Drive-Abgleich und werden nach einer Offline-Phase nachgeholt. Vorgemerkt wird nur, wenn Drive verbunden ist oder die Erinnerungen aktiv sind.

### Entscheidungen in Phase 3

| Entscheidung | Grund |
|---|---|
| Berechtigung `calendar.app.created` | Die schmalste, die reicht: eigene Kalender anlegen und deren Termine verwalten. Geprüft in Googles Dokumentation am 16. Nov 2026: Sie gilt für Kalender anlegen, prüfen, löschen und für Termine – aber nicht für die Liste aller Kalender ([Übersicht](https://developers.google.com/workspace/calendar/api/auth), [Kalender anlegen](https://developers.google.com/workspace/calendar/api/v3/reference/calendars/insert), [Termine](https://developers.google.com/workspace/calendar/api/v3/reference/events/list), [Kalenderliste](https://developers.google.com/workspace/calendar/api/v3/reference/calendarList/list)). |
| Die App findet ihren Kalender nur über die gemerkte ID | Folge der schmalen Berechtigung: Sie darf die Liste deiner Kalender nicht lesen. Die ID steht in `_meta.json`. Geht sie verloren, legt die App einen neuen Kalender an. |
| Kalender-Abgleich vergleicht „soll“ und „ist“, statt Änderungen nachzuspielen | Wie beim Drive-Abgleich: Ein unterbrochener Abgleich muss nichts nachholen, die nächste Runde stellt dasselbe Ziel her. |
| Bei doppelten Terminen bleibt der mit der kleineren Termin-ID | So entscheiden sich Laptop und iPhone immer für denselben, egal wer zuerst abgleicht. |
| Die Termin-ID wird mit einem um eine Sekunde erhöhten Zeitstempel in die Notiz eingetragen | Sie soll über Drive auf dem anderen Gerät ankommen, darf aber nie eine echte Bearbeitung verdrängen, die dort inzwischen gemacht wurde. |
| Verwaiste Termine räumt nur „Erinnerungen neu aufbauen“ auf | Im normalen Abgleich könnte ein Gerät sonst den Termin einer Aufgabe löschen, die das andere Gerät gerade erst angelegt hat. |
| Termine in der Vergangenheit werden nicht neu angelegt | Eine Erinnerung käme ohnehin nicht mehr. Vorhandene bleiben, solange die Aufgabe offen ist. |
| „Nach n Mal“ wird als „noch n Mal“ gespeichert und zählt herunter | So steht in der Datei immer, wie oft die Aufgabe noch kommt, ohne den Verlauf auszählen zu müssen. |
| Der Abhak-Verlauf behält die letzten 12 Zeitpunkte | Der Kommentar in der Drive-Datei soll lesbar bleiben. |
| Ohne Fälligkeit keine Wiederholung | Wer eine Wiederholung ohne Datum setzt, bekommt den ersten Termin der Regel als Datum. „Fälligkeit entfernen“ entfernt auch die Wiederholung. |
| „Ab Erledigung“ kennt nur Abstände | „3 Tage nach dem letzten Mal“ und „jeden Montag“ widersprechen sich; darum gibt es dort keine Wochentage. |
| Termine zählen im Kalender nicht als „beschäftigt“ | Sie sind Erinnerungen, keine Termine mit Dauer. |
| Die Einstellung „Erinnerungen aktiv“ wandert über Drive auf alle Geräte | Du aktivierst einmal. Jedes Gerät pflegt den Kalender dann mit. |
| Am Handy erscheint das Aufgaben-Menü unten über die ganze Breite | Gut mit dem Daumen erreichbar; nichts ragt aus dem Bildschirm. |

### Einschränkungen

- **Gleichen Laptop und iPhone in denselben Sekunden ab, kann ein Termin kurz hin- und herspringen** (z. B. alter und neuer Titel), bis beide den Stand aus Drive haben. Danach stimmt er.
- **Uhren:** Wie beim Drive-Abgleich gewinnt die zuletzt geänderte Fassung.
- **Die Zeitzone ist fest Europe/Berlin.** Auf Reisen in eine andere Zeitzone erinnert der Kalender zur deutschen Uhrzeit.
- **„Kalender behalten“ beim Deaktivieren** lässt die bisherigen Termine stehen. Sie erinnern weiter, werden aber nicht mehr gepflegt.
- **`[x] ` am Zeilenanfang tippen** erledigt eine Aufgabe sofort, auch eine wiederkehrende. Die Wiederholung greift nur beim Abhaken über das Kästchen.

---

## 9. Einrichtungstag

Eine Anleitung zum Abarbeiten, Schritt für Schritt. Hier steht nur, was du selbst tun musst, weil es dein iPhone, deine Google-Anmeldung oder deine Apple-Notizen braucht. Claude meldet sich nie für dich an.

**Dauer insgesamt:** etwa 3 bis 4 Stunden (geschätzt, nicht gemessen). Gut auf zwei Tage zu verteilen: **Teil 1 iPhone** (Schritte 1–6, etwa 1,5 Stunden), **Teil 2 Import** (Schritte 7–9, etwa 2 Stunden plus die Zeit, in der Claude die Marker-Tabelle anpasst).

**Wenn irgendwo etwas hakt – gilt für jeden Schritt:**
1. In der App: Zahnrad → ganz unten **Diagnose** → **Bericht kopieren**.
2. Den Bericht in den Chat mit Claude einfügen, dazu in einem Satz, bei welchem Schritt es hakt. Vom iPhone aus: in der Claude-App einfügen oder in eine Mail an dich selbst und am Laptop kopieren.
3. Der Bericht enthält keine Notiztexte, keine Listennamen und keine E-Mail-Adresse, nur Technik (was genau drinsteht: Abschnitt 15, „Diagnose-Bericht“). Eine Fehlermeldung auf dem Bildschirm am besten zusätzlich wörtlich abschreiben oder als Bildschirmfoto schicken.

### Schon erledigt

- Google Cloud eingerichtet (Drive und Kalender in einem Projekt, Anleitung in Abschnitt 7) – 17. Nov 2026
- Client-ID in `src/konfig.ts` eingetragen und veröffentlicht – 17. Nov 2026
- Laptop verbunden: Anmeldung, Abgleich, Ordner „Gedankenwelt“ mit lesbaren Markdown-Dateien in Drive – 17. Nov 2026
- Erinnerungen am Laptop aktiviert, Kalender-Selbsttest ohne Fehler, „Wochenplanung“ steht einmal im Kalender „Gedankenwelt“ – 20. Nov 2026
- Nach Phase 6, Etappe A: Abgleich und Kalender-Selbsttest mit der Content-Security-Policy geprüft – 25. Nov 2026
- **Teil 1 (iPhone, Schritte 1–6) – erledigt am 4. Dez 2026:** App installiert, angemeldet, Abgleich, Erinnerungen (Probe-Aufgabe und Tagebuch-Erinnerung kamen pünktlich), beide Selbsttests bestanden, Prüfliste Blöcke 1–5 bestanden. Ein Fehler gefunden und behoben (Datum/Uhrzeit im Eingabe-Blatt ließ sich nicht leeren → „ד, Abschnitt 16). Diagnose-Bericht vom iPhone am 21. Dez 2026: „Still erneuern“ klappt auch nach Tagen ohne Eingabe; nach 11 Tagen Pause (16. Dez) wollte Google einmal eine Anmeldung, wie am Laptop. Keine Fehler.
- Benachrichtigungen am Laptop: bewusst **nicht** eingerichtet, Erinnerungen kommen nur am iPhone (deine Wahl, 20. Nov 2026; Anleitung für später im Anhang unten)

### Teil 1: iPhone

#### Schritt 1: Laptop vorbereiten (5 Minuten)

1. Die installierte App am Laptop einmal ganz schließen und wieder öffnen, damit die neueste Version läuft.
2. Wolke oben rechts antippen → **Jetzt abgleichen**.

**Geklappt, wenn:** die Wolke einen blassen Haken zeigt. Erst dann ans iPhone – der Laptop soll zuerst alles in Drive haben.
**Bei Problemen:** Abschnitt 7, „Wenn etwas nicht abgleicht“, sonst Diagnose-Bericht.

#### Schritt 2: App auf dem iPhone installieren (10 Minuten)

1. In **Safari** <https://massmodesanto.github.io/gedankenwelt/> öffnen.
2. Unten auf **Teilen** (Quadrat mit Pfeil) → **Zum Home-Bildschirm** → **Hinzufügen**.
3. Die App **vom Home-Bildschirm** öffnen, nicht in Safari weiterarbeiten. Die installierte App hat einen eigenen Speicher, getrennt von Safari ([Apple, WWDC 2023](https://developer.apple.com/videos/play/wwdc2023/10120/)).

**Geklappt, wenn:** die App ohne Adressleiste startet und die Startseite zeigt.
**Bei Problemen:** Fehlt „Zum Home-Bildschirm“, im Teilen-Menü nach unten scrollen oder über „Aktionen bearbeiten“ einblenden. Sonst Bildschirmfoto an Claude.

#### Schritt 3: Anmelden und Abgleich einschalten (10 Minuten)

1. In der installierten App: Zahnrad → **Google Drive** → **Mit Google verbinden**. Beim Hinweis „App nicht überprüft“: **Erweitert** → **Weiter zu Gedankenwelt** (Erklärung in Abschnitt 7).
2. Zurück in der App: **Abgleich einschalten**. Fragt die App, ob die Beispieldaten gelöscht werden sollen: **ja**.
3. Warten, bis die Wolke einen Haken zeigt.

**Geklappt, wenn:** deine Listen und Notizen vom Laptop am iPhone erscheinen und die Wolke einen Haken zeigt.
**Bei Problemen:** Landet die App nach der Anmeldung nicht wieder in der App oder steht dort nicht „Angemeldet“: Diagnose-Bericht schicken (er enthält das Anmelde-Protokoll). Abgleich-Fehler: Abschnitt 7, „Wenn etwas nicht abgleicht“.

#### Schritt 4: Erinnerungen am iPhone (15 Minuten, plus 5 Minuten Warten)

1. In der App: Zahnrad → **Erinnerungen** → **Aktivieren**. Die App springt kurz zu Google und fragt die Kalender-Berechtigung an. Zustimmen.
2. **Google Kalender** aus dem App Store installieren und mit demselben Google-Konto anmelden. Beim ersten Start **Mitteilungen erlauben** (nachträglich: iPhone-Einstellungen → Mitteilungen → Google Kalender).
3. In der Google-Kalender-App: Menü (drei Striche) → bei **Gedankenwelt** muss ein Haken sitzen. Fehlt der Kalender: nach unten ziehen zum Aktualisieren.
4. In der Gedankenwelt eine Probe-Aufgabe anlegen (**+ Neu**), Uhrzeit in fünf Minuten, Erinnerung „Zur Uhrzeit“.
5. **Tagebuch:** Zahnrad → Tagebuch → Schreib-Erinnerung **An**, Uhrzeit auf in fünf Minuten. Wenn die Mitteilung gekommen ist: die gewünschte Uhrzeit einstellen (z. B. 21:00).
6. Fokus-Modi („Nicht stören“, „Schlafen“) lassen Mitteilungen nur durch, wenn Google Kalender dort erlaubt ist.

**Geklappt, wenn:** nach fünf Minuten am iPhone je eine Mitteilung für die Probe-Aufgabe und für „Tagebuch schreiben“ kommt. Danach die Probe-Aufgabe löschen.
**Bei Problemen:** Liste „Eine Erinnerung kommt nicht“ weiter unten. Hilft das nicht: Diagnose-Bericht.

*Warum die Google-Kalender-App und nicht Apples Kalender:* siehe Anhang.

#### Schritt 5: Selbsttests am iPhone (10 Minuten, nach über einer Stunde nochmal 2 Minuten)

Alles in der installierten App:
1. Zahnrad → Google Drive → **Drive-Zugriff prüfen**.
2. Zahnrad → Erinnerungen → **Kalender-Selbsttest starten**.
3. Zahnrad → Google Drive → **Still erneuern**. Die App springt kurz weg und zurück.
4. Zahnrad → Diagnose → **Bericht kopieren** und einmal irgendwo einfügen (z. B. in eine Mail an dich, nicht abschicken nötig). So weißt du, dass es am Tag X klappt.
5. Die App ganz schließen (vom unteren Rand hochwischen und wegschieben). **Nach über einer Stunde** wieder öffnen und Punkt 3 wiederholen.

**Geklappt, wenn:** „Drive-Zugriff klappt“, der Kalender-Selbsttest „Alles in Ordnung“ meldet, im Protokoll „Still erneuert – ohne Eingabe“ steht (auch nach der Stunde) und der eingefügte Bericht vollständig ist.
**Bei Problemen:** Diagnose-Bericht schicken – er enthält die Ergebnisse beider Selbsttests und das Anmelde-Protokoll. Klappt „Still erneuern“ am iPhone nicht, ist das wichtig zu wissen: Dann müsste die App öfter neu anmelden (Hintergrund: Abschnitt 7, „Anmeldung testen“).

#### Schritt 6: Prüfliste abhaken (30 Minuten)

Die Prüfliste unten durchgehen und abhaken. Alles, was nicht stimmt, gesammelt an Claude: was du gemacht hast, was passiert ist, am besten mit Bildschirmfoto.

### Teil 2: Import aus Apple Notizen

Erst **nach** Teil 1, damit die importierten Notizen gleich in deinem Drive gesichert sind. Die Anleitungen zu den drei Import-Wegen stehen in Abschnitt 10.

#### Schritt 7: Import-Beispiele exportieren (30 Minuten)

1. **Kurzbefehl bauen** nach Abschnitt 10, „Weg A: Kurzbefehl“. Die Anleitung ist noch nicht am Gerät geprüft; rechne damit, dass eine Aktion etwas anders heißt.
2. **Zwei bis drei echte Notizen exportieren** – eine mit Checkliste, eine mit Überschriften, eine lange. Jede auf beiden Wegen: einmal über „Teilen“ → „Als Markdown exportieren“ (Weg B) und einmal mit dem Kurzbefehl (Weg A).
3. **Die Dateien auf den Laptop bringen** und in den Ordner `~/Dokumente/Claude/gedankenwelt/import-beispiele/` legen (anlegen, falls er fehlt). Der Ordner steht in `.gitignore` und wird nie hochgeladen. Am einfachsten: am iPhone in der Dateien-App nach Google Drive sichern und am Laptop herunterladen.

**Geklappt, wenn:** im Ordner `import-beispiele/` vier bis sechs Dateien liegen (`.md` und `.txt`).
**Bei Problemen:** Heißt eine Aktion im Kurzbefehl anders oder fehlt sie: Bildschirmfoto an Claude, die Anleitung wird dann angepasst. Klappt der Kurzbefehl gar nicht, reicht für den Anfang Weg B.

#### Schritt 8: Import kalibrieren (mit Claude, etwa 30 Minuten Chat)

1. Claude Bescheid geben: „Die Import-Beispiele liegen in `import-beispiele/`.“
2. Claude vergleicht die echten Dateien mit dem, was der Import erwartet, und passt die Marker-Tabelle (Abschnitt 10, „Marker-Tabelle“, Datei `src/logik/import/marker.ts`) und die Automatik an. Das ist die Stelle, an der sich zeigt, wie Apple Checklisten wirklich schreibt. Ins Repo kommen dabei nur **erfundene** Nachbildungen, nie Auszüge aus deinen Dateien.
3. Nach dem Update die App am Laptop und am iPhone einmal neu laden.

**Geklappt, wenn:** die Vorschau (Zahnrad → „Import aus Apple Notizen“ → Dateien wählen) deine Beispiel-Notizen richtig zeigt: Checklisten-Punkte als Aufgaben, Aufzählungen als normale Notizen, eine Apple-Notiz als die erwartete Zahl an Notizen. Hier noch **nicht** importieren.
**Bei Problemen:** Stimmt in der Vorschau etwas nicht, Bildschirmfoto der Vorschau an Claude.

#### Schritt 9: Echter Import (30–60 Minuten)

1. Alle Notizen exportieren (Weg A, B oder beides, Abschnitt 10) und in die App holen (Abschnitt 10, „Dateien in die App holen“). Am iPhone dabei auf die Dateiauswahl achten (Prüfliste).
2. Die **Vorschau** prüfen: Zahl der Notizen, Listen, Aufgaben. Bei Bedarf unter „Zuordnung und Zerlegung“ umstellen.
3. Importieren. Die App legt vorher von selbst eine Sicherung an.
4. Stichproben: ein paar Listen öffnen, einmal suchen, „Alle Aufgaben“ ansehen.
5. Warten, bis die Wolke einen Haken zeigt, und in Google Drive nachsehen, ob die neuen Listen im Ordner „Gedankenwelt“ liegen.
6. **Die Apple-Notizen erst löschen, wenn alles stimmt** – und der Abgleich mit Drive einen Haken zeigt.

**Geklappt, wenn:** die Stichproben stimmen, die Suche die importierten Notizen findet und die Wolke einen Haken zeigt.
**Bei Problemen:** Liste „Der Import“ weiter unten. Ein Import lässt sich rückgängig machen.

### Prüfliste zum Abhaken

Alles hier war vorher nur am Laptop, mit simuliertem Drive/Kalender oder mit der Safari-Engine am Laptop (WebKit) getestet. **Teil 1 am echten iPhone bestanden am 4. Dez 2026** (abgehakt); offen sind nur noch die Punkte zum Import. Nicht abhakbare Punkte bitte an Claude melden.

**Safari und Bedienung am iPhone**
- [x] Die App startet ohne Browserleiste, oben ist die Uhrzeit lesbar, die Home-Leiste unten verdeckt nichts.
- [x] Hell und Dunkel sehen richtig aus (Zahnrad → Darstellung).
- [x] In einer Liste schreiben: einmal Enter = neue Zeile, zweimal Enter = neue Notiz. Die Tastatur bleibt dabei offen.
- [x] Die Zeile, in der du tippst, verschwindet nicht hinter der Tastatur.
- [x] `#` tippen: Ein Tag lässt sich im Dropdown gut mit dem Finger treffen.
- [x] In einer Notiz die Knöpfe **In den Papierkorb** und **Verschieben nach …** antippen: Sie reagieren beim ersten Tipp (in Etappe B für Safari repariert).
- [x] Eine Notiz am Griff verschieben (Ziehen).
- [x] **+ Neu** auf der Startseite: Das Eingabe-Blatt für To-dos öffnet sich, alle Felder sind gut zu treffen, „Anlegen“ klappt. Ein Tipp auf ein To-do öffnet es zum Ändern. Das „ד leert Datum und Uhrzeit (nachgebaut am 4. Dez, am iPhone bestätigt am 21. Dez 2026).
- [x] „Alle Aufgaben“: Filter-Chips antippen.
- [x] Suche mit einem Tippfehler findet die richtige Notiz; Antippen springt zur Stelle.

**Drive am iPhone**
- [x] Am iPhone eine Notiz schreiben → nach kurzer Zeit erscheint sie am Laptop (dort „Jetzt abgleichen“).
- [x] Am Laptop eine Notiz ändern → sie erscheint am iPhone.
- [x] Am iPhone eine Notiz löschen → sie ist am Laptop im Papierkorb.

**Kalender und Erinnerungen**
- [x] Mitteilung der Probe-Aufgabe kam pünktlich (Schritt 4).
- [x] Eine Aufgabe mit Uhrzeit am iPhone verschieben → der Termin im Google Kalender wandert mit.
- [x] Eine wiederkehrende Aufgabe (z. B. „Wochenplanung“) abhaken → der Termin wandert auf das nächste Datum (auch am Laptop noch nie beobachtet).
- [x] Mitteilung „Tagebuch schreiben“ kam (Schritt 4).

**Tagebuch am iPhone**
- [x] Wischen zwischen den Tagen.
- [x] Kalender-Symbol zum Nachtragen eines früheren Tags.
- [x] Gewohnheiten antippen.
- [x] Ort eintippen → **Karte** öffnet Apple Karten.

**Offline am iPhone**
- [x] Flugmodus an, App ganz schließen und neu öffnen: Die Notizen sind da, die Wolke ist durchgestrichen.
- [x] Offline eine Notiz schreiben, Flugmodus aus: Die Wolke zeigt nach kurzer Zeit wieder einen Haken, die Notiz ist am Laptop.

**Diagnose-Bericht am iPhone**
- [x] „Bericht kopieren“ meldet Erfolg, und der Bericht lässt sich woanders einfügen (Schritt 5). Klappt das Kopieren nicht, sagt die App, dass du ihn von Hand markieren sollst – dann das versuchen und melden.

**Import (Teil 2)**
- [ ] Kurzbefehl läuft (Schritt 7).
- [ ] Dateiauswahl am iPhone: `.md`- und `.txt`-Dateien lassen sich antippen (nicht ausgegraut).
- [ ] Dateiauswahl am iPhone: Mehrere Dateien lassen sich auf einmal wählen.
- [ ] Importierte Notizen kommen im echten Google Drive an (Schritt 9).

### Wenn etwas nicht klappt

**Immer zuerst:** Diagnose-Bericht kopieren und an Claude (siehe Anfang dieses Abschnitts).

**Der Abgleich:** Abschnitt 7, „Wenn etwas nicht abgleicht“.

**Der Import:**

1. Eine Datei lässt sich am iPhone nicht auswählen (ausgegraut): Weg C benutzen (Text kopieren und einfügen) und Claude Bescheid geben.
2. Checklisten kommen als normale Notizen an, oder Aufzählungspunkte als Aufgaben: nicht importieren, sondern Claude eine Beispieldatei geben. Das behebt eine Zeile in der Marker-Tabelle.
3. Zu viele oder zu wenige Notizen: in der Vorschau unter „Zuordnung und Zerlegung“ den Trennmodus umstellen.
4. Schon importiert und es stimmt nicht: Zahnrad → „Import aus Apple Notizen“ → **Rückgängig**. Alles aus diesem Import liegt dann 30 Tage im Papierkorb.
5. Letzter Ausweg: „Sicherung vor dem letzten Import“ herunterladen und über „Import aus ZIP“ einspielen. Das ersetzt den ganzen Stand der App durch den von vor dem Import.

**Eine Erinnerung kommt nicht:**

1. Hat die Aufgabe eine **Uhrzeit**? Ohne Uhrzeit gibt es keinen Termin.
2. Steht der Termin im Google Kalender unter „Gedankenwelt“? Wenn nein: In der App die Wolke antippen → „Jetzt abgleichen“. Steht dort ein bernsteinfarbener Hinweis zu den Erinnerungen, sagt er, was fehlt.
3. Fehlt auf einem Gerät die Kalender-Berechtigung: Zahnrad → Erinnerungen → erneut aktivieren.
4. Der Termin steht im Kalender, aber es kommt keine Mitteilung: Das liegt dann am Gerät – Mitteilungen der Google-Kalender-App, Fokus-Modus (Schritt 4), am Laptop der offene Kalender-Tab (Anhang).
5. Stimmt im Kalender etwas nicht (doppelt, veraltet, verwaist): Zahnrad → Erinnerungen → **Erinnerungen neu aufbauen**.
6. Den Kalender „Gedankenwelt“ versehentlich im Google Kalender gelöscht: Die App legt ihn beim nächsten Abgleich neu an und trägt alle offenen Aufgaben mit Uhrzeit wieder ein.
7. Hilft nichts: **Kalender-Selbsttest** starten und Claude den Diagnose-Bericht schicken (er enthält das Ergebnis des Selbsttests).

### Anhang

**Warum die Google-Kalender-App und nicht Apples Kalender?** Einen belastbaren Vergleich habe ich nicht gefunden (Stand 16. Nov 2026), nur Erfahrungsberichte. Die sprechen für die Google-App: Apples Kalender holt Google-Termine in Abständen ab und nicht sofort; Nutzer und ein Entwickler berichten von 30 Sekunden bis mehreren Minuten Verzögerung und von langsamem Abgleich ([Apple-Entwicklerforum](https://developer.apple.com/forums/thread/766375), [Apple-Forum](https://discussions.apple.com/thread/255205067)). Bei einer Aufgabe, die du kurz vor ihrer Uhrzeit anlegst oder verschiebst, käme die Erinnerung dann zu spät oder gar nicht. Das ist eine Einschätzung aus Berichten, keine Messung.

**Wenn du trotzdem Apples Kalender nutzen willst:** iPhone-Einstellungen → Kalender → Accounts → Google-Konto hinzufügen, „Kalender“ einschalten. Zusätzliche Kalender wie „Gedankenwelt“ gibst du für Apple-Geräte unter <https://calendar.google.com/calendar/syncselect> frei (Haken bei „Gedankenwelt“ setzen, speichern). Diesen Weg kenne ich aus früheren Google-Anleitungen; ich habe ihn für diese README nicht neu nachgeprüft.

**Benachrichtigungen am Laptop (Chrome unter Ubuntu) – nicht nötig** (deine Wahl, 20. Nov 2026). Die Anleitung bleibt für den Fall, dass sich das ändert. Quelle: [Google-Hilfe „Fehlende Kalender-Benachrichtigungen“](https://support.google.com/calendar/answer/12200012), Stand 16. Nov 2026.

1. <https://calendar.google.com> in Chrome öffnen → Zahnrad → **Einstellungen** → links unter **Allgemein** → **Benachrichtigungseinstellungen** → **Desktop-Benachrichtigungen** wählen.
2. Fragt Chrome, ob calendar.google.com Benachrichtigungen zeigen darf: **Zulassen**. Nachträglich: Schloss-Symbol links neben der Adresse → Benachrichtigungen → Zulassen.
3. **Der Kalender muss in einem Tab offen sein**, sonst erscheint am Laptop nichts. Am einfachsten: den Tab anpinnen (Rechtsklick auf den Tab → „Anpinnen“).
4. Kommt trotzdem nichts: In die Adresszeile `chrome://flags/#enable-system-notifications` eingeben, die Einstellung umschalten, Chrome neu starten. Google nennt das ausdrücklich für Linux. Prüfe außerdem in den Ubuntu-Einstellungen → Benachrichtigungen, dass Chrome erlaubt ist und „Nicht stören“ aus ist.

Unter Ubuntu selbst habe ich das nicht ausprobiert.

---

## 10. Phase 4: Import aus Apple Notizen

Ein **einmaliger Umzug**, kein laufender Abgleich. Du findest ihn unter Zahnrad → **Import aus Apple Notizen**.

### Was fertig ist

- **Drei Wege** herein: Kurzbefehl-Dateien (A), Markdown-Export (B), Text einfügen (C). A und B lassen sich mischen.
- **Dateiauswahl** über die normale Dateiauswahl des Geräts (mehrere Dateien), am Laptop zusätzlich Ziehen und Ablegen, auch ganzer Ordner. Bilder und andere Anhänge werden übergangen.
- **Vorschau** mit allen Zahlen, Hinweisen und Einstellungen je Datei, bevor irgendetwas gespeichert wird.
- **Sicherheit:** automatische ZIP-Sicherung vor jedem Import, Import-Verlauf, „Rückgängig“ je Import, Erkennung schon importierter Dateien.
- **Marker-Tabelle** für Checklisten und Aufzählungen an einer einzigen Stelle im Code (`src/logik/import/marker.ts`).

### Geprüft und nicht geprüft

- **Geprüft mit Tests (103 neue):** Kopf vollständig, unvollständig und fehlend; Zeitzonen; alle Marker der Tabelle; die Automatik bei Text mit, ohne und mit gemischten Leerzeilen; beide festen Trennmodi; Aufzählungen mit Unterpunkten; Überschriften in beiden Modi; Links, fett und kursiv, Tabellen, Bildverweise, Tags, Windows-Zeilenenden, Sonderzeichen; Kombination A + B; Dubletten; Rückgängig mit und ohne nachträglich Bearbeitetes; Sicherung vor dem Schreiben; Warnung ohne Google; importierte Daten → Drive-Markdown → identische Daten; eine Notiz mit 1.000 Zeilen wird in unter 100 Millisekunden zerlegt.
- **Geprüft im Browser** (Entwicklungsversion im eingebauten Browser der Claude-App, mit den erfundenen Testdateien aus `src/logik/import/testdaten/`):
  - Weg A und B zusammen: sechs Dateien und ein Bild gewählt → fünf Apple-Notizen in der Vorschau, das Bild als „nicht gelesen“ gezählt, die doppelt vorhandene Notiz kombiniert.
  - Umschalten: Trennmodus, Aufzählungspunkte, Überschriften, Kombination trennen und wieder zusammenführen, einzelne Notiz ausschließen – die Zahlen ändern sich jeweils sofort.
  - Ziel-Liste für zwei markierte Dateien auf einmal; Datum von Hand gesetzt.
  - Warnung ohne Google-Verbindung, dann „Trotzdem importieren“: 38 Notizen in 17 Listen, 11 Aufgaben, davon 7 offen.
  - Danach: Suche mit Tippfehler („Pfandflashen“) findet den importierten Absatz mit Pfad und Datum; die sieben offenen Aufgaben stehen in der To-do-Box; eine importierte Notiz erscheint als Gedanke des Tages; die Tabelle steht als eine Notiz in ihrer Unterliste.
  - Erneuter Import derselben Dateien (eine davon umbenannt): alle als „schon importiert“ erkannt und zum Überspringen vorgewählt.
  - Weg C: Titel und Text eingetippt, Kästchen-Zeichen werden Aufgaben, der doppelte Titel fällt weg.
  - Rückgängig: zwei Notizen vorher bearbeitet und eine eigene ergänzt → die App nennt beide Zahlen, legt 38 Notizen und 14 Listen in den Papierkorb und lässt die drei Listen stehen, in denen die eigene Notiz liegt.
  - Handy-Breite (375 Pixel): alle Bildschirme ohne seitliches Scrollen. Die Dateien habe ich dabei per Skript in die Dateiauswahl gelegt – das Auswahlfenster des Geräts selbst lässt sich so nicht bedienen.
- **Geprüft mit der WebKit-Engine** (WebKitGTK 4.1, das ist auf dem Laptop schon installiert; gleiche Engine-Familie wie Safari): Die gebaute App liest dort `.md`- und `.txt`-Dateien aus der Dateiauswahl und zeigt dieselbe Vorschau wie in Chrome.
- **Nicht geprüft:** das Auswahlfenster am echten iPhone (ob Dateien ausgegraut sind), echte Exportdateien aus Apple Notizen, der Kurzbefehl, der Weg der importierten Notizen ins echte Google Drive. Einen Safari-nahen Testbrowser (Playwright WebKit) konnte ich nicht starten: Er braucht zwei Systembibliotheken, für die Admin-Rechte nötig wären.

### Die drei Wege im Überblick

| | Weg A: Kurzbefehl | Weg B: Markdown | Weg C: Einfügen |
|---|---|---|---|
| Wie viele auf einmal | alle Notizen | am iPhone eine nach der anderen | eine |
| Datum und Ordner | ja, aus dem Kopf | nein, in der Vorschau festlegen | Datum im Formular |
| Formatierung, Links | gehen verloren | bleiben erhalten | gehen verloren |
| Checklisten | unsicher | vermutlich als `- [ ]` | je nach Kopie |
| Aufwand | Kurzbefehl einmal bauen | pro Notiz ein paar Tipper | pro Notiz kopieren |

Bei rund 20 Notizen lohnt sich **beides zusammen**: der Kurzbefehl für Datum und Ordner, der Markdown-Export für den Inhalt (siehe „Kombination A + B“).

### Weg A: Kurzbefehl

**Noch nicht am Gerät geprüft.** Die Aktionen kenne ich aus englischen Anleitungen ([MacMost](https://macmost.com/how-to-back-up-your-apple-notes.html), [AppleToolBox](https://appletoolbox.com/use-this-trick-to-sync-apple-notes-and-microsoft-word/), [Automators-Forum](https://talk.automators.fm/t/batch-export-share-of-ios-notes-possible/11891), Stand 17. Nov 2026). Eine Anleitung mit den deutschen Bezeichnungen habe ich nicht gefunden; die Namen unten sind meine Übersetzung und können leicht abweichen.

Jede Datei soll so beginnen:

```
---
quelle: apple-notizen
titel: Reise-App Ideen
ordner: Projekte/Reise-App
erstellt: 2024-03-12T21:04:00+01:00
geaendert: 2026-10-02T08:15:00+02:00
---
<Text der Notiz>
```

So baust du den Kurzbefehl in der App **Kurzbefehle**:

1. Unten **Kurzbefehle** → oben rechts **+** → Name „Notizen exportieren“.
2. Aktion **Notizen suchen** hinzufügen. Den Schalter **Beschränken** (Limit) ausschalten, damit alle Notizen kommen. Zum Ausprobieren zuerst einen Filter setzen: **Filter hinzufügen** → „Ordner“ „ist“ → ein kleiner Ordner.
3. Aktion **Wiederholen mit jedem** hinzufügen. Sie zeigt von selbst auf „Notizen“ aus Schritt 2.
4. **In** die Wiederholung (zwischen „Wiederholen“ und „Wiederholung beenden“) die Aktion **Text** ziehen und dies eintragen. Die Wörter in eckigen Klammern sind Variablen: Über der Tastatur **Wiederholungsobjekt** antippen, dann das eingefügte Feld antippen und die Eigenschaft wählen.

   ```
   ---
   quelle: apple-notizen
   titel: [Wiederholungsobjekt → Name]
   ordner: [Wiederholungsobjekt → Ordner]
   erstellt: [Wiederholungsobjekt → Erstellungsdatum]
   geaendert: [Wiederholungsobjekt → Änderungsdatum]
   ---
   [Wiederholungsobjekt → Text]
   ```

   Bei den beiden Datumsfeldern: Feld antippen → **Datumsformat** → **ISO 8601** → **Zeit einbeziehen** einschalten.
5. Darunter, noch in der Wiederholung, die Aktion **Datei sichern**:
   - **Nachfragen, wo gesichert werden soll** ausschalten (sonst fragt sie bei jeder Notiz).
   - Als Ort einen Ordner wählen, z. B. „Auf meinem iPhone“ → neuer Ordner „Notizen-Export“.
   - **Unterpfad:** `[Wiederholungsobjekt → Name].txt`
   - **Überschreiben, falls Datei existiert** einschalten.
6. Oben auf **Fertig**, dann den Kurzbefehl antippen. Beim ersten Lauf fragt iOS, ob er auf die Notizen zugreifen darf: **Immer erlauben**.

Worauf du achten solltest:

- **Viele Notizen:** Bricht der Kurzbefehl ab, in den iPhone-Einstellungen → Kurzbefehle → Erweitert das Teilen großer Datenmengen erlauben (so beschreibt es eine englische Anleitung; den deutschen Namen des Schalters habe ich nicht nachgeprüft).
- **Zahl prüfen:** Ein älterer Forenbeitrag berichtet, „Notizen suchen“ habe höchstens 26 Notizen geliefert ([Automators-Forum](https://talk.automators.fm/t/batch-export-share-of-ios-notes-possible/11891)). Ob das noch gilt, weiß ich nicht. Zähl die Dateien im Zielordner nach.
- **Gesperrte Notizen** kommen laut einer Anleitung als leere Datei mit nur dem Titel an. Die App zeigt sie in der Vorschau als „leer“ und importiert sie nicht.
- **Ordner:** Vermutlich liefert die Eigenschaft nur den Namen des direkten Ordners, nicht den ganzen Pfad. Verschachtelte Ordner kannst du in der Vorschau über die Ziel-Liste nachbilden.
- **Bekannte Schwäche:** Kurzbefehle liefern reinen Text. Formatierung und Links gehen verloren, Checklisten möglicherweise auch.

Die App ist beim Kopf nachsichtig: Fehlen Zeilen, fehlt die abschließende `---`-Zeile oder steht das Datum in deutscher Schreibweise (`12.03.2024, 21:04`), liest sie, was da ist, und sagt in der Vorschau, was fehlt. Fehlt der Kopf ganz, gilt der Dateiname als Titel.

### Weg B: Als Markdown exportieren

Seit iOS 26 ([MacRumors](https://www.macrumors.com/how-to/ios-import-export-markdown-apple-notes/), [La De Du](https://ladedu.com/how-to-export-notes-as-markdown-files-from-apple-notes/), Stand 17. Nov 2026). Die deutschen Menünamen stammen aus dem Auftrag und sind nicht am Gerät geprüft.

1. Die Notiz öffnen.
2. Oben rechts auf **Teilen**.
3. **Als Markdown exportieren** wählen. Fehlt der Eintrag, zuerst „Mehr anzeigen“.
4. **In Dateien sichern** → Ordner wählen → **Sichern**.

Was dabei entsteht:

- Eine Datei mit der Endung `.md`, benannt nach der ersten Zeile der Notiz (nach etwa 75 Zeichen abgeschnitten).
- Hat die Notiz Bilder oder Anhänge, legt Apple einen **Ordner** an: die `.md`-Datei und daneben die Anhänge. Wähle einfach alles aus oder zieh am Laptop den ganzen Ordner in die App – sie nimmt nur die `.md`-Datei und zählt, was sie liegen lässt.
- Erstelldatum und Ordner stehen **nicht** in der Datei. Beides legst du in der Vorschau fest.

**Mehrere Notizen auf einmal** geht am iPhone und iPad nicht, nur am Mac (mehrere markieren → Ablage → Exportieren als → Markdown). So steht es bei La De Du; Apples eigene Seite dazu konnte ich nicht lesen.

Wie Apple Checklisten in die Datei schreibt, habe ich nirgends belegt gefunden. Die App erkennt deshalb eine breite Auswahl (siehe „Marker-Tabelle“).

### Weg C: Text in die App kopieren

Die Notlösung, wenn eine Datei nicht will.

1. In Apple Notizen den Text der Notiz markieren und kopieren.
2. In der App: Zahnrad → **Import aus Apple Notizen** → **Text einfügen**.
3. **Titel** eintragen (wird der Name der neuen Liste), **Ziel-Liste** wählen, auf Wunsch ein **Datum** setzen, den Text ins große Feld einfügen.
4. **Zur Vorschau** – ab hier geht es weiter wie bei den Dateien.

Steht der Titel im eingefügten Text noch einmal als erste Zeile, lässt die App ihn weg.

### Kombination A + B

Liegt dieselbe Notiz in beiden Formen vor (gleicher Titel, Groß- und Kleinschreibung egal), fasst die Vorschau sie zu einem Eintrag zusammen: **Inhalt aus Markdown, Datum und Ordner aus der Kurzbefehl-Datei.** Mit „Getrennt lassen“ nimmst du das zurück; dann stehen beide einzeln da und du schließt eine aus. Kommt ein Titel öfter als einmal je Form vor, kombiniert die App nicht – sie könnte nicht wissen, was zusammengehört.

### Dateien in die App holen

- **iPhone:** „Dateien auswählen“ öffnet die Dateien-App. Dort den Ordner öffnen, oben rechts auf die drei Punkte → **Auswählen**, alle Dateien antippen, **Öffnen**.
- **Laptop:** „Dateien auswählen“ oder Dateien und Ordner auf die Seite ziehen.

Die Dateiauswahl hat bewusst **keinen Filter für Dateitypen**. Der Grund: iOS graut Dateien aus, deren Typ es dem Filter nicht zuordnen kann, und Safari kommt mit Dateiendungen im Filter schlecht zurecht ([caniuse](https://www.caniuse.com/input-file-accept), [Bericht von WriteFreely](https://writefreely.org/issues/334), [WebKit-Fehler 229456](https://bugs.webkit.org/show_bug.cgi?id=229456), Stand 17. Nov 2026). Ohne Filter ist alles auswählbar; was keine `.md`- oder `.txt`-Datei ist, sortiert die App selbst aus. Der Preis: Am iPhone erscheint vor der Dateien-App möglicherweise ein kleines Menü („Fotomediathek“, „Foto aufnehmen“, „Dateien auswählen“). Ob das am echten iPhone so klappt, steht auf der Prüfliste in Abschnitt 9, „Einrichtungstag“.

### Wie aus einer Apple-Notiz Listen und Notizen werden

- **Apple-Ordner → Liste**, verschachtelte Ordner → verschachtelte Listen. Gibt es an der Stelle schon eine gleichnamige Liste, wird sie benutzt.
- **Apple-Notiz → neue Unterliste** mit dem Titel als Namen. Der Titel wird nicht zusätzlich als Notiz übernommen.
- **Text → Notizen.** Trennmodus je Datei:
  - **Automatisch:** Betrachtet werden nur gewöhnliche Textzeilen (keine Aufzählungen, Überschriften, Tabellen). Steht mehr als die Hälfte von ihnen direkt – ohne Leerzeile – bei einer anderen Textzeile, wird jede Zeile eine Notiz. Sonst trennt die Leerzeile, wie überall in der App. Die Vorschau sagt, wofür sich die Automatik entschieden hat.
  - **Leerzeilen** oder **Jede Zeile** erzwingen das eine oder das andere.
- **Aufzählungspunkte** (`-`, `*`, `+`, `•`, `‣`, `▪`, `–`, `1.`, `1)`) werden einzelne Notizen. Eingerückte Unterpunkte bleiben als `- Unterpunkt` beim Elternpunkt. Abschaltbar: Dann bleibt die Aufzählung zusammen.
- **Checklisten → Aufgaben**, abgehakte als erledigt. Jeder Eintrag wird eine eigene Aufgabe, auch ein eingerückter.
- **Überschriften → weitere Unterlisten**, verschachtelt nach ihrer Ebene (`##` unter `#`). Gleichnamige Überschriften an derselben Stelle füllen dieselbe Unterliste. Umschaltbar: Dann bleibt die Überschrift als fett geschriebene Notiz stehen.
- **Tags** wie `#reise` werden erkannt und stehen danach im Tag-Dropdown.
- **Formatierung:** `**fett**`, `*kursiv*`, `` `Code` `` und Links bleiben. `__fett__` und `_kursiv_` werden in die Schreibweise der App umgeschrieben, maskierte Zeichen wie `\.` aufgelöst.
- **Tabellen und Code-Blöcke** bleiben jeweils eine Notiz.
- **Bilder, Zeichnungen, Anhänge** werden nicht übernommen. Die Vorschau nennt die Zahl je Datei.
- **Datum:** Alle Notizen einer Apple-Notiz bekommen deren Erstell- und Änderungsdatum. Ist es unbekannt, gilt das Importdatum – oder das Datum, das du in der Vorschau setzt. Ein Datum in der Zukunft wird auf „jetzt“ gekürzt.
- **Bereinigt** werden Zeilenenden (`\r\n`), Leerzeichen am Zeilenende, Sonder-Leerzeichen und unsichtbare Zeichen.
- **Importierte Aufgaben** haben keine Fälligkeit und erzeugen deshalb keine Kalendertermine.

### Vorschau und Import

1. **Oben** steht, was insgesamt entsteht („38 Notizen in 17 Listen, 11 Aufgaben, davon 7 offen“).
2. **Je Apple-Notiz eine Karte:** Pfad, Zahlen, Datum, Weg und Hinweise („1 Bild oder Anhang wird nicht übernommen“, „Datum unbekannt“, „schon am … importiert“).
3. **„Zuordnung und Zerlegung“** klappt die Einstellungen auf: Ziel-Liste, Trennmodus, Aufzählungspunkte, Überschriften, Datum.
4. **„Erste Notizen ansehen“** zeigt je entstehender Liste die ersten drei Notizen.
5. **Mehrere auf einmal:** Kästchen an den Karten ankreuzen, dann oben „Ziel-Liste …“, „Nicht importieren“ oder „Importieren“.
6. **Schalter „Importierte Listen für den Gedanken des Tages freigeben“** – standardmäßig an.
7. **Importieren.** Bist du nicht mit Google verbunden, fragt die App einmal nach. Danach die Zusammenfassung mit dem Knopf zur Gedankenwelt.

Verlässt du die Seite zwischendurch (etwa um erst Google zu verbinden), bleibt die Auswahl erhalten, bis du die App neu lädst.

### Sicherung, Verlauf, Rückgängig

Alles unter Zahnrad → **Import aus Apple Notizen**:

- **Sicherung vor dem letzten Import:** Die App sichert vor jedem Import den ganzen Stand als ZIP in der Browser-Datenbank. Schlägt das fehl, wird nichts importiert. Aufgehoben wird immer nur die jüngste Sicherung; herunterladen kannst du sie dort.
- **Import-Verlauf:** Datum und Uhrzeit, Weg, Zahl der Dateien, Listen und Notizen.
- **Rückgängig je Import:** Alles aus diesem Import wandert in den Papierkorb und bleibt dort 30 Tage wiederherstellbar. Hast du seitdem etwas davon bearbeitet, nennt die App die Zahl. Listen, in denen inzwischen eigene Notizen oder eigene Unterlisten liegen, bleiben stehen – sonst verschwände dein Eigenes mit.
- **Keine Dubletten:** Jede Datei bekommt einen Fingerabdruck aus ihrem Inhalt (unabhängig vom Dateinamen). Wählst du dieselbe Datei noch einmal, ist „überspringen“ vorgewählt. Nach einem „Rückgängig“ gilt die Datei wieder als neu.

Der Import läuft offline. Die neuen Listen und Notizen gehen danach über dieselbe Warteschlange nach Drive wie jede andere Änderung, eine Datei je Liste.

### So steht es in den Dateien

Importiertes trägt eine `import_id`. Sie steht unauffällig am Ende des Metadaten-Kommentars und im Dateikopf der Liste:

```
---
id: 01…
name: Wocheneinkauf
…
import: 01KA…
---

[ ] Haferflocken
<!-- id:01… erstellt:2026-09-01T05:30:00Z geaendert:2026-11-14T17:45:10Z pos:1 wiederholung:keine imp:01KA… -->
```

Der Import-Verlauf steht in `_meta.json` unter `importe` und wandert so auf alle Geräte. Ohne Import ändert sich an den Dateien nichts.

### Marker-Tabelle

Alle Zeichen, an denen der Import Checklisten und Aufzählungen erkennt, stehen in `src/logik/import/marker.ts` – und nur dort. Ein neues Zeichen ist eine neue Zeile; die Tests prüfen jede Zeile der Tabelle von selbst mit.

| Zeichen am Zeilenanfang | Bedeutung |
|---|---|
| `[ ]`, `[]`, `☐`, `○`, `◦`, `◯` | offene Aufgabe |
| `[x]`, `[X]`, `☑`, `☒`, `✅`, `✓`, `✔` | erledigte Aufgabe |
| `-`, `*`, `+`, `•`, `‣`, `▪`, `–`, `1.`, `1)` | Aufzählungspunkt |

Vor einem Aufgaben-Zeichen darf ein Aufzählungszeichen stehen (`- [ ] Milch`, `* ☐ Milch`). Die Kreise `○ ◦ ◯` gelten nur als Aufgabe, wenn sie nicht eingerückt unter einem Aufzählungspunkt stehen – dort sind sie das übliche Zeichen für Unterpunkte.

### Entscheidungen in Phase 4

| Entscheidung | Grund |
|---|---|
| Dateien kommen über die Dateiauswahl, nicht aus `Gedankenwelt/_import/` in Drive | Mit der Berechtigung `drive.file` sieht die App nur Dateien, die sie selbst angelegt hat. So steht es im Auftrag; `KONZEPT.md`, Abschnitt 9, ist angepasst. |
| Dateiauswahl ohne Filter für Dateitypen | Am iPhone darf keine `.md`- oder `.txt`-Datei ausgegraut sein. Aussortiert wird in der App. |
| Jede Apple-Notiz wird eine **neue** Unterliste, auch wenn es eine gleichnamige schon gibt | So lässt sich ein Import sauber rückgängig machen, ohne Vorhandenes anzufassen. Nur Ordner-Listen werden wiederverwendet, wie im Auftrag verlangt. |
| Checklisten-Einträge werden immer einzelne Aufgaben, auch bei „Aufzählungspunkte zusammen“ | Eine Aufgabe ist in der App eine Notiz. Mehrere Kästchen in einer Notiz gibt es nicht. |
| Automatik zählt Zeilen in Blöcken statt Leerzeilen | „Kaum Leerzeilen, aber viele Zeilen“ wird so zu einer festen Regel mit einer Schwelle (mehr als die Hälfte), die sich in einem Satz erklären lässt. |
| Titel aus der ersten Überschrift, nicht aus dem Dateinamen | Apple kürzt Dateinamen nach etwa 75 Zeichen. |
| Zeile, die nur aus einem Anhang besteht, fällt ganz weg | Sonst bliebe eine Notiz stehen, die nur „Vertrag.pdf“ heißt. |
| Fingerabdruck aus dem bereinigten Inhalt, mit einer einfachen Streufunktion (cyrb53) | Soll nur auffallen lassen, wenn dieselbe Datei zweimal gewählt wird. Läuft ohne Wartezeit und ohne Browser-Funktionen, also auch in den Tests. |
| Import-Verlauf in `_meta.json` statt nur auf dem Gerät | „Rückgängig“ und die Dubletten-Erkennung sollen auch auf dem zweiten Gerät funktionieren und einen Neuaufbau aus Drive überstehen. |
| „Rückgängig gemacht“ lässt sich nicht zurücknehmen | Beim Zusammenführen zweier Geräte gewinnt immer der rückgängig gemachte Eintrag. Zurückholen geht über den Papierkorb. |
| „Bearbeitet seit dem Import“ = `geaendert` liegt nach dem Zeitpunkt des Imports | Importierte Notizen tragen das alte Apple-Datum oder das Importdatum, nie ein späteres. |
| Listen mit eigenem Inhalt bleiben beim Rückgängig stehen | Der Abgleich holt eine gelöschte Liste ohnehin zurück, solange eine lebende Notiz darin liegt. So ist es von Anfang an eindeutig. |
| Importierte Notizen bekommen das Änderungsdatum der Apple-Notiz | So verlangt es der Auftrag. Für den Abgleich ist das unkritisch: Die Notizen sind neu, es gibt keine ältere Fassung, gegen die sie verlieren könnten. |
| Nur die jüngste Import-Sicherung wird aufgehoben | Bei 20 Notizen in ein bis zwei Durchgängen reicht das; mehrere ZIPs würden den Browser-Speicher am iPhone unnötig füllen. |
| Die Vorschau zeigt den Rohtext der Notizen | Man sieht genau, was gespeichert wird – auch Zeichen, die später als Formatierung verschwinden. |

### Einschränkungen

- **Die Erkennung beruht auf Annahmen.** Kein echtes Exportbeispiel lag vor. Besonders unsicher: wie Apple Checklisten schreibt, im Markdown-Export wie im reinen Text.
- **Kreise sind zweideutig.** Benutzt Apple `◦` im reinen Text nur für Unterpunkte und verliert der Kurzbefehl die Einrückung, würden Unterpunkte zu offenen Aufgaben. Das zeigt sich an den echten Dateien und ist dann eine Zeile in der Marker-Tabelle.
- **Überschriften erkennt der Import nur in Markdown** (`# …`). Im reinen Text des Kurzbefehls sind sie normale Zeilen.
- **Unterstrichen, durchgestrichen, hervorgehoben** kennt die App nicht. `<u>` wird entfernt, der Rest bleibt als Zeichen im Text stehen.
- **Links ohne Web-Adresse** (z. B. auf andere Notizen) bleiben als Text in eckigen Klammern stehen.
- **Zwei Apple-Notizen mit gleichem Titel** im selben Ordner werden zwei gleichnamige Listen.
- **Kein Import in eine vorhandene Liste hinein:** Es entsteht immer eine Unterliste. Verschieben kannst du die Notizen danach in der App.
- **Die Sicherung liegt nur in diesem Browser.** Wer sie aufheben will, lädt sie herunter.

---

## 11. To-do-Feld: Priorität und Stand

Gebaut am 20. Nov 2026. Unter jeder Aufgabe stehen neben „Termin“ zwei kleine Knöpfe: **Prio** (ein Tipp: keine → hoch → mittel → niedrig → keine) und **offen / in Arbeit**. Solange nichts gesetzt ist, erscheinen sie nur beim Bearbeiten oder wenn die Maus über der Aufgabe ist. In der To-do-Box und der Sammelansicht zeigt `!!!`, `!!` oder `!` die Priorität, dazu „in Arbeit“.

Geprüft: Tests (Dateiformat, Sortierung, Wiederholung) und im Browser mit simuliertem Drive, auch in Handy-Breite. Nicht geprüft: am iPhone und der Abgleich über das echte Google Drive.

Wunsch von Massimo vom 17. Nov 2026. Die Fragen unten sind am 20. Nov 2026 geklärt:

| Thema | Entscheidung |
|---|---|
| Deadline | Kein neues Feld. Die vorhandene Fälligkeit reicht, Name bleibt. |
| Priorität | Drei Stufen: hoch, mittel, niedrig – dazu „keine“. |
| Stand | Offen oder in Arbeit. Abhaken heißt „erledigt“. |
| Kategorie | Kein neues Feld, Tags (`#arbeit`) reichen. |
| Sortierung | To-do-Box: erst Priorität, dann Fälligkeit. Sammelansicht: Gruppen (überfällig, heute, demnächst, ohne Datum) bleiben, innerhalb jeder Gruppe erst Priorität, dann Fälligkeit. |
| Kalender | Unverändert, Priorität und Stand stehen nicht im Termin. |
| Bedienung | Kleine Knöpfe neben dem „Termin“-Knopf unter der Aufgabe; ein Tipp schaltet weiter. |
| Wiederholung | Die nächste Wiederholung behält die Priorität, der Stand springt auf „offen“. |
| Dateiformat | `prio:hoch` und `stand:in_arbeit` im Metadaten-Kommentar, nur wenn gesetzt. Alte Dateien bleiben lesbar. |

Ursprünglicher Wunsch: Er ist mit dem To-do-Feld noch nicht zufrieden und will:

- **Deadline-Datum** angeben können.
- **Priorität** eintragen können.
- **Stand** des To-dos eintragen können (z. B. offen, in Arbeit, wartet – genaue Stufen noch offen).
- To-dos **kategorisieren** können.

Vor dem Bauen mit ihm klären:

- **Deadline und Fälligkeit:** Aufgaben haben schon eine Fälligkeit mit Datum und optionaler Uhrzeit (Knopf „Termin“ unter der Aufgabe, Aufgaben-Menü). Ist die Deadline etwas anderes (z. B. „spätestens bis“ neben „anfangen am“), oder war die Fälligkeit nur schwer zu finden?
- **Priorität:** wie viele Stufen, und sortiert sie die To-do-Box und die Sammelansicht?
- **Stand:** welche Stufen, und was passiert beim Abhaken?
- **Kategorie:** eigenes Feld, oder reichen Tags (`#arbeit`) bzw. Listen? Tags gibt es schon samt Filter in der Suche.
- **Kalender:** Sollen Priorität oder Stand im Termin stehen, und bekommt die Deadline eine eigene Erinnerung?
- **Dateiformat:** Neue Felder müssen in den Metadaten-Kommentar der Drive-Dateien (wie `faellig:`), damit sie zwischen Laptop und iPhone abgleichen. Ältere Dateien ohne die Felder müssen weiter lesbar bleiben.

Der Kalender-Test mit einer echten Aufgabe ist am 20. Nov 2026 nachgeholt (Abschnitt 9, „Schon erledigt“).

## 12. Notizen mit Namen und kompakte Listen

Wunsch von Massimo vom 20. Nov 2026, statt Phase 5 (Verlinken mit `[[ ]]`, zurückgestellt):

| Thema | Entscheidung |
|---|---|
| Name einer Notiz | Die erste Zeile. Hat eine Notiz mehr als eine Zeile, erscheint die erste fett als Name, darunter der Text. Kein eigenes Feld – so wie in Apple Notizen. |
| Kurze Notizen | Eine Zeile = der ganze Gedanke. Kein Pfeil, Anzeige wie bisher. |
| Listenansicht | Mehrzeilige Notizen sind zugeklappt: Pfeil, Name, rechts das Datum (bei Aufgaben auch Priorität und Fälligkeit). Antippen klappt auf, der Pfeil klappt wieder zu. |
| Sprung zu einer Notiz | Aus Suche, Gedanke des Tages oder To-do-Box ist die Notiz gleich aufgeklappt. Mit den Pfeiltasten in eine zugeklappte Notiz wandern klappt sie ebenfalls auf. |
| Dateiformat | Unverändert. Es ist nur eine andere Darstellung desselben Texts. |
| Später möglich | Umschalter pro Liste „ausgeschrieben / kompakt“. |

Gebaut am 20. Nov 2026. Geprüft: Tests für die Namens-Regel; im Browser mehrzeilige Notiz geschrieben (Name wird beim Tippen hervorgehoben), Zuklappen beim Verlassen, Aufklappen per Klick (ohne dass die Tastatur aufgeht), Zuklappen per Pfeil, Pfeiltaste in eine zugeklappte Notiz, Sprung aus der Suche, Handy-Breite. Nicht geprüft: am iPhone.

Der Name ist nicht echt fett, sondern mit einer feinen Kontur hervorgehoben. Echte Fettschrift ist breiter und würde beim Tippen den Cursor gegen den sichtbaren Text verschieben.

## 13. Tagebuch

Ein eigener Bereich für tägliche Einträge (KONZEPT.md, Abschnitt 13). Gebaut wird in vier Etappen, „Aufräumen mit Claude“ kommt später.

| Etappe | Inhalt | Stand |
|---|---|---|
| 1 | Tagesseite, Überschrift, Bewertung, Drive-Monatsdateien, Suche, Design Papier/Kerzenlicht | gebaut am 22. Nov 2026 |
| 2 | Monatsansicht, Karte auf der Startseite, Tagesspur, „Vor einem Jahr“ | gebaut am 22. Nov 2026 |
| 3 | Gewohnheiten, Schreibimpulse | gebaut am 22. Nov 2026 |
| 4 | Tägliche Schreib-Erinnerung über den Kalender (abschaltbar) | gebaut am 22. Nov 2026 |
| später | Knopf „Aufräumen mit Claude“ | zurückgestellt |

### So benutzt du es (Etappe 1)

- **Öffnen:** Gedankenwelt → oberste Kachel „Tagebuch“. Sie zeigt immer den heutigen Tag.
- **Tag wechseln:** ‹ › neben dem Datum, am Handy nach links/rechts wischen, oder das Kalender-Symbol oben rechts zum Nachtragen. In die Zukunft geht es nicht.
- **Tageswechsel um 4 Uhr:** Was du um 1 Uhr nachts schreibst, gehört noch zum Vortag.
- **Überschrift und Bewertung:** Überschrift antippen und tippen. Die Bewertung hat fünf Stufen (schlecht, durchwachsen, okay, gut, sehr gut); dieselbe Stufe nochmal antippen entfernt sie.
- **Schreiben:** wie überall in der App – einmal Enter neue Zeile, zweimal Enter neuer Absatz. `#tags` und `[ ]`-Aufgaben funktionieren; Aufgaben erscheinen in den To-dos mit Herkunft „Tagebuch“.
- **Suche:** findet auch Tagebuch-Einträge („Tagebuch › 22. Nov 2026 · Überschrift“). Im Filter: Tagebuch mit / ohne / nur Tagebuch.
- **Gedanke des Tages:** nimmt nie etwas aus dem Tagebuch.

### Etappe 2: Monat, Startseite, Tagesspur

- **Startseite:** Karte „Tagebuch“ zwischen To-dos und Gedankenwelt, als einzige in den Tagebuch-Farben. Sie zeigt die Überschrift von heute (sonst den ersten Absatz oder „Was war heute?“), die Bewertung als fünf Punkte und „Vor einem Jahr“, falls es etwas gibt. Antippen öffnet den heutigen Tag.
- **Tagesspur** unter dem Text: eine Zeile „✓ 2 erledigt · ◆ 5 neue Gedanken“, antippen klappt auf. Erledigt = an diesem Tag abgehakte Aufgaben, auch einzelne Male wiederkehrender. Neue Gedanken = an diesem Tag angelegte Notizen außerhalb des Tagebuchs. Bloß bearbeitete Notizen zählen nicht, gelöschte verschwinden. Es gilt derselbe Tageswechsel um 4 Uhr. Die Spur wird jedes Mal neu berechnet und nicht gespeichert.
- **Vor einem Jahr:** Unter der Spur steht, falls vorhanden, derselbe Tag im Vorjahr (Überschrift, erster Absatz, Bewertung). Aus dem 29. Februar wird der 28.
- **Monatsansicht:** „Tagebuch · Monat“ oben links oder Wochentag/Monat neben der großen Tageszahl antippen. Kalenderraster ab Montag: Tage nach Bewertung eingefärbt, geschriebene Tage ohne Bewertung als Fläche, Tage ohne Eintrag gestrichelt, heute umrandet, Zukunft blass. Darunter bester Tag (bei Gleichstand der jüngste), Tage geschrieben, erledigte Aufgaben, neue Gedanken und die häufigsten Tags der Tagebuch-Einträge. Monatswechsel mit ‹ ›.
- Geprüft: Tests für Tagesspur (auch wiederkehrende und beendete Wiederholungen), Monatsübersicht, Kalenderraster, „Vor einem Jahr“. Im Browser mit erfundenen Einträgen: Spur auf- und zuklappen, Abhaken erscheint sofort, Monatszahlen nachgerechnet, Startseiten-Karte, Handy-Breite. Nicht geprüft: am iPhone.

### Etappe 3: Gewohnheiten und Schreibimpulse

- **Gewohnheiten** richtest du unter Einstellungen → Tagebuch ein: anlegen, umbenennen (Namen antippen), mit ↑ ↓ sortieren, deaktivieren. Auf der Tagesseite stehen sie unter der Bewertung zum Abhaken. Deaktivierte verschwinden dort; an Tagen, an denen sie abgehakt waren, bleiben sie sichtbar. Gibt es noch keine, zeigt die Tagesseite den Link „+ Gewohnheiten einrichten“.
- **Monatsansicht:** pro Gewohnheit eine Zeile mit Balken, z. B. „Sport 14/20 Tage“ (von den bisherigen Tagen des Monats).
- **Schreibimpulse:** Solange ein Tag leer ist, steht über dem Schreibfeld eine Frage. Antippen übernimmt sie als Kopfzeile des Tages (in Akzentfarbe, × entfernt sie wieder), ↻ zeigt eine andere, ignorieren geht auch. 60 eingebaute Fragen zu Dankbarkeit, Rückblick, Ausblick, Energie und Begegnungen; unter Einstellungen → Tagebuch → Schreibimpulse lassen sie sich bearbeiten (eine pro Zeile) und wiederherstellen.
- **Welche Frage an welchem Tag:** fest aus dem Datum berechnet, gemischt in Runden von 60 Tagen. Laptop und iPhone zeigen dieselbe Frage, ohne einen Verlauf abgleichen zu müssen; innerhalb einer Runde kommt keine doppelt. (Abweichung vom Konzept, das „wie beim Gedanken des Tages“ mit gespeichertem Verlauf vorsah.) ↻ gilt nur auf diesem Gerät und bis zum Verlassen des Tages.
- **Speicherort (Abweichung vom Konzept):** Gewohnheiten und eigene Fragen stehen in `_Tagebuch/_tagebuch.json`, nicht in `_meta.json`. Ältere App-Versionen schreiben `_meta.json` neu und hätten unbekannte Felder dabei verworfen. Die übernommene Frage und die abgehakten Gewohnheiten eines Tages stehen im Kommentar unter der Tageszeile (`impuls:…`, `gewohnheiten:…`).
- **Sicherheit:** Eine Gewohnheit, die beim Abgleich auf einer Seite fehlt (z. B. weil `_tagebuch.json` in Drive kaputt ist), gilt nie als gelöscht. Es gibt nur „deaktivieren“, kein Löschen.
- Geprüft: Tests für die Fragen-Auswahl, `_tagebuch.json` (exakt hin und zurück, kaputte Datei), Abgleich mit beschädigter Datei, Zählung im Monat. Im Browser: anlegen, umsortieren, abhaken, deaktivieren, Frage übernehmen und wechseln, Monatsansicht, Handy-Breite. Nicht geprüft: am iPhone.
- Bekannt: Die Fragen sind in der Gegenwart formuliert („heute“), auch wenn du einen vergangenen Tag nachträgst.

### Etappe 4: Schreib-Erinnerung

- **Einstellen:** Einstellungen → Tagebuch → Schreib-Erinnerung **An**, darunter die Uhrzeit (vorbelegt 21:00). Standard ist **Aus**, damit ohne dein Zutun nichts im Kalender erscheint.
- **Wie es funktioniert:** Ein einziger täglicher Serientermin „Tagebuch schreiben“ im Kalender „Gedankenwelt“ (Erinnerung zur Uhrzeit, Link zum Tagebuch in der Beschreibung). Er beginnt an einem festen Tag (1. Jan 2026), damit er nicht jeden Tag geändert werden muss; Google zeigt ihn an jedem Tag. Uhrzeit ändern ändert den Termin, Ausschalten löscht ihn. Im Kalender von Hand gelöscht: Die App legt ihn beim nächsten Abgleich neu an.
- **Voraussetzung:** Die Erinnerungen der App müssen aktiviert sein (Einstellungen → Erinnerungen); sonst steht ein Hinweis unter dem Schalter.
- **Speicherort:** Auch diese Einstellung liegt in `_Tagebuch/_tagebuch.json` (Schutz vor älteren App-Versionen) und gilt auf allen Geräten.
- **Grenze:** Die Erinnerung kommt jeden Tag, auch wenn du an dem Tag schon geschrieben hast. Der Kalender kann das nicht wissen.
- Geprüft: Tests (genau ein Serientermin, Uhrzeit ändern, ausschalten, zwei Geräte gleichzeitig, „Neu aufbauen“ räumt ihn nicht weg, von Hand gelöscht; Google-Format mit `RRULE:FREQ=DAILY` hin und zurück; Dateiformat). Im Browser mit simuliertem Kalender: einschalten, Uhrzeit ändern, ausschalten. Nicht geprüft: mit dem echten Google Kalender und am iPhone (Abschnitt 9, Schritt 4, Punkt 5).

### Ort des Tages (22. Nov 2026)

- Unter der Überschrift steht ein Feld **Ort** (z. B. „Lissabon, Alfama“). Ein Ort pro Tag, einfach eintippen.
- Daneben öffnet **Karte** den Ort in der Karten-App: am iPhone Apple Karten, sonst Google Maps, jeweils in einem neuen Tab. Kostenlos, ohne Konto. Die App selbst fragt keinen Kartendienst an; erst beim Antippen geht der Ortsname an Apple bzw. Google.
- „Vor einem Jahr“ zeigt den Ort mit. In der Monatsdatei steht er im Kommentar unter der Tageszeile (`ort:Lissabon%2C%20Alfama`).
- Bewusst nicht gebaut (Massimos Wahl): eine Karte mit allen Orten in der App und „aktueller Standort“. Ginge kostenlos mit OpenStreetMap, schickt dann aber Ortsnamen an deren Dienst.
- Geprüft: Tests (Monatsdatei, Karten-Link mit Sonderzeichen). Im Browser: Ort eintippen, Link, Handy-Breite. Nicht geprüft: am iPhone (öffnet sich Apple Karten?).

### So steht es in Drive

Eine Datei pro Monat: `Gedankenwelt/_Tagebuch/2026/2026-11.md`.

```
---
art: tagebuch
monat: 2026-11
---

## 2026-11-22 · Ein ruhiger Sonntag
<!-- tag-id:… erstellt:… geaendert:… bewertung:4 -->

Lange spazieren gewesen.
<!-- id:… erstellt:… geaendert:… pos:1 -->
```

- Die Überschrift steht lesbar in der Tageszeile, die Bewertung im Kommentar darunter.
- Von Hand ergänzte Absätze und Tage (auch mit Überschrift) werden beim nächsten Abgleich übernommen. Absätze ganz oben, vor der ersten Tageszeile, gehören zum Ersten des Monats.
- Gelöschte Tagebuch-Absätze liegen wie alles andere in `_papierkorb.md` und merken sich ihren Tag (`tag:2026-11-22`).

### Entscheidungen

- **Ordner `_Tagebuch/` statt `Tagebuch/` (Abweichung vom Konzept):** Ältere Versionen der App lesen jeden Ordner ohne Unterstrich als Listen. Ein lange offener alter Browser-Tab hätte die Monatsdateien sonst als Listen „Tagebuch › 2026 › 2026-11“ gedeutet und umgeschrieben. Ordner mit Unterstrich lassen alle bisherigen Versionen garantiert in Ruhe.
- **Feste Liste mit fester ID** (wie der Eingang) statt eines neuen Feldes `art` an jeder Liste. Sie ist nicht löschbar, nicht verschiebbar, nicht umbenennbar und erscheint nicht in der Listenauswahl. Ein Apple-Ordner „Tagebuch“ wird beim Import eine normale Liste.
- **Tagebuchtag mit fester ID aus dem Datum:** Setzen Laptop und iPhone offline beide eine Überschrift für denselben Tag, bleibt es ein Eintrag; die neuere Fassung gewinnt.
- **Keine Namen und kein Zuklappen im Tagebuch** (Abschnitt 12 gilt dort nicht): Der Tag hat eine eigene Überschrift, der Text soll sich durchgehend lesen.
- **Tageswechsel fest 4 Uhr.** Einstellbar machen, falls nötig.
- **Schrift Literata** ist als Programmbaustein eingebunden (keine Verbindung zu Google Fonts, funktioniert offline).

### Geprüft und nicht geprüft

Geprüft: Tests für Tageszuordnung, Monatsdatei (exakt hin und zurück, von Hand geschrieben, Papierkorb), Abgleich zweier Geräte (auch derselbe Tag auf beiden), fremde Dateien in `_Tagebuch/`, Suchfilter und Herkunft. Im Browser mit simuliertem Drive: Überschrift, Bewertung, Absätze und Aufgabe schreiben, Vortag nachtragen, Wischen, Sprung aus der To-do-Box, Suche mit Filter, Papier (hell) und Kerzenlicht (dunkel), Handy-Breite.

Nicht geprüft: mit dem echten Google Drive, am iPhone (Wischen, Kalender-Auswahl, Tastatur).

**Wichtig nach dem Update:** Die App auf jedem Gerät einmal neu laden, damit keine alte Version mehr läuft.


## 14. Design „Planer“ (23. Nov 2026)

Die ganze App (außer dem Tagebuch) hat ein neues Aussehen bekommen: warmes Grau statt Blaugrau, die To-dos wie in einem Taschenkalender. Ausgesucht hat Massimo es aus mehreren Vorschauen; das Tagebuch-Design „Papier/Kerzenlicht“ bleibt unverändert.

### Was sich geändert hat
- **Farben:** hell `#f3f1ec` (Hintergrund), Karten `#fbfaf7`, Kacheln weiß; dunkel `#1c1b19` / `#262522` / `#302f2b`. Violett bleibt für Gedanke des Tages und Gedankenwelt. Alle Werte stehen als Variablen oben in `src/ui/stil.css`.
- **To-dos als Kacheln:** jede Aufgabe eine eigene Kachel. Oben links ein kleines **Kalenderblatt** (Wochentag und Tag; bei mehr als 7 Tagen Abstand steht statt des Wochentags der Monat). Unter dem Text: Abstand in Worten („seit 2 Tagen“, „heute“, „morgen“, „in 4 Tagen“), Uhrzeit, Priorität, Stand, Wiederholung und Liste.
- **Farbskala nach Datum** (je näher, desto wärmer): überfällig rot · heute orange · in 1–2 Tagen gelb · in 3–7 Tagen türkis · später grau · ohne Datum leeres, gestricheltes Blatt.
- **Priorität** als rosa Flagge mit Wort (hoch/mittel/niedrig), **„in Arbeit“** als blaues Schild – auch an zugeklappten Notizen und an den Knöpfen beim Bearbeiten.
- **Startseite:** Zähl-Chips „1 überfällig · 1 heute · 7 offen“ im Kopf der To-do-Karte; ein Tipp öffnet „Alle Aufgaben“ gleich mit dem passenden Filter. 6 Aufgaben.
- **Alle Aufgaben:** oben Filter-Chips (Alle, Überfällig, Heute, In Arbeit, Hoch – Chips ohne Treffer werden ausgeblendet), darunter die Aufgaben nach Monaten („November“, „Januar 2027“), „Ohne Datum“ am Ende. Der Filter steht in der Adresse (`#/aufgaben/heute`), die Zurück-Taste funktioniert also.
- **Gedankenwelt und Listen:** Kacheln weiß wie die To-dos, Unterlisten heben sich ab.
- **Zweier-Raster (Nachtrag, 23. Nov 2026):** Auf Massimos Wunsch stehen die To-dos auf der Startseite und in „Alle Aufgaben“ als Kästchen in zwei Spalten (Laptop und Handy). Das ganze Kästchen ist in der Farbe des Datums getönt, ohne Datum bleibt es weiß und hat kein Kalenderblatt. Der Farbstreifen links ist dafür entfallen. Startseite zeigt jetzt 6 Aufgaben (geht im Raster auf). Am Handy rückt das Kalenderblatt über den Titel; Titel höchstens zweizeilig, lange Wörter werden mit Bindestrich getrennt (in der Vorschau des Desktop-Programms fehlt das Trennwörterbuch, dort wird ohne Bindestrich umbrochen).

### Entscheidungen
- Dringlichkeit (Datum) und Priorität sind bewusst getrennt: Farbe des Kalenderblatts = Datum, rosa Flagge = Priorität. So konkurriert Rot nie mit „wichtig“.
- Die Reihenfolge der Aufgaben auf der Startseite bleibt wie bisher (erst Priorität, dann Fälligkeit). In „Alle Aufgaben“ wird nach Datum sortiert, bei gleichem Zeitpunkt die wichtigere zuerst.
- Die Logik (Farbstufe, Abstandstext, Kalenderblatt, Filter, Monatsgruppen) steht mit Tests in `src/logik/aufgaben.ts`.
- `KONZEPT.md` liegt außerhalb des Repos. Abschnitt 6 dort ist am 21. Dez 2026 auf „Planer“ nachgetragen und verweist hierher; maßgeblich für das Aussehen ist dieser Abschnitt.

### Geprüft und nicht geprüft
- Geprüft in der Vorschau mit Beispieldaten: Laptop- und Handy-Breite, hell und dunkel; Startseite, Alle Aufgaben mit Filtern, Gedankenwelt, Listen, Einstellungen.
- Nicht geprüft: echtes iPhone (kommt am Ende, README Abschnitt 9).

## 15. Phase 6: Härtung (ab 24. Nov 2026)

Auftrag: `~/Downloads/PHASE-6.md`. Was daran überholt ist, steht in `CLAUDE.md` („Phase 6: Was am Auftrag überholt ist“). Keine neuen Funktionen, nur Robustheit. Gearbeitet wird in drei Etappen, je eigener Chat. Jeder Chat trägt hier ein, was erledigt ist, damit der nächste dort weitermacht.

### Fortschritt
- **Etappe A – §1 Datensicherheit, §2 Sicherheit** (begonnen 24. Nov 2026)
  - [x] Formatversion und Migrationen (Drive-Dateien und lokale Datenbank)
  - [x] Kaputte Dateien in Drive: lesen, was geht, nichts Unlesbares überschreiben, Kopie, Hinweis
  - [x] Meldungen bei vollem Speicher und Datenbankfehlern
  - [x] Alle Lösch- und Überschreibstellen durchgesehen
  - [x] Markdown-Anzeige gegen eingeschleustes HTML/Skripte getestet
  - [x] Anmelde-Token: Speicherort geprüft und begründet
  - [x] Content-Security-Policy (mit echtem Google geprüft am 25. Nov 2026: Abgleich und Kalender-Selbsttest laufen)
  - [x] `npm audit`, Repo und gebaute App auf Geheimnisse geprüft
  - **Etappe A abgeschlossen am 24. Nov 2026**, Prüfung mit echtem Google am 25. Nov 2026 bestanden.
- **Etappe B – §3 Ende-zu-Ende-Tests, §5 Bedienbarkeit** (begonnen 25. Nov 2026). Plan in sechs Schritten:
  - [x] 1. Playwright eingerichtet, erste Tests: Schreiben nach der Absatz-Regel, Suche (siehe „Etappe B: Ergebnisse“)
  - [x] 2. Übrige Abläufe getestet (25. Nov 2026): Tag-Dropdown, Suche mit Filtern, Aufgaben und Wiederholungen, To-do-Feld (Priorität/Stand), „Alle Aufgaben“ mit Filter-Chips, Gedankenwelt mit Kacheln, Unterlisten, Anheften, Verschieben, Notizen mit Namen, Papierkorb, Import mit Testdateien, Tagebuch, Hell/Dunkel, Offline, Abgleich mit simuliertem Drive und Kalender
  - [~] 3. Safari-Probleme: WebKit läuft am Laptop, alle Tests bestehen dort. Ein Fehler gefunden und behoben (Knöpfe „In den Papierkorb“ und „Verschieben nach …“ am Handy). Am echten iPhone noch nicht geprüft.
  - [x] 4. Ende-zu-Ende-Tests in GitHub Actions vor dem Bauen (25. Nov 2026, siehe „Ende-zu-Ende-Tests bei GitHub“)
  - [x] 5. Bedienbarkeit (25. Nov 2026): Kontraste nach WCAG AA, `axe-core`-Prüfung, Tastatur und Fokus, Durchsicht der Texte (siehe „Bedienbarkeit“ unten)
  - [x] 6. Diesen Abschnitt nachgeführt
  - **Etappe B abgeschlossen am 25. Nov 2026.** Offen bleibt nur die Probe am echten iPhone (Schritt 3, gehört zum Einrichtungstag).
  - Wird das Nutzungslimit knapp: B1 = Schritte 1–4, B2 = Schritt 5 in einem neuen Chat.
- **Etappe C – §4 Leistung, §6 Einrichtungstag, §7 Aufräumen, §8 Zusammenfassung** (begonnen 4. Dez 2026). Plan in fünf Schritten:
  - [x] C1. Leistung gemessen, Engpass beim Tippen in großen Listen behoben (siehe „Etappe C: Ergebnisse“)
  - [x] C2. Diagnose-Bericht (Einstellungen → Diagnose, Knopf „Bericht kopieren“, ohne Notizinhalt), 4. Dez 2026
  - [x] C3. Anleitung für den Einrichtungstag (Abschnitt 9 umgebaut: Schritte 1–9 mit Dauer, Erfolgszeichen und „bei Problemen“, dazu Prüfliste zum Abhaken), 4. Dez 2026
  - [x] C4. Aufräumen, 21. Dez 2026: unbenutzter Code entfernt (`setzeAufgabe`, `aufgabenZusammenfassung`, `KaestchenSymbol`, `istUlid`, Gestaltung der alten Aufgaben-Eingabezeile), Kommentare zur alten To-do-Box berichtigt, README-Kopf und Abschnitt 6 nachgeführt, Prüfliste abgehakt, `KONZEPT.md` Abschnitt 6 auf „Planer“ nachgetragen (liegt außerhalb des Repos)
  - [x] C5. Zusammenfassung von Phase 6, 21. Dez 2026 (siehe „Zusammenfassung Phase 6“ unten)
  - **Etappe C und damit Phase 6 abgeschlossen am 21. Dez 2026.**

### Etappe A: Ergebnisse

**Formatversion und Migrationen** (`src/logik/format.ts`, Tests in `format.test.ts`)
- Die App schreibt Format **1**. `_meta.json` und `_Tagebuch/_tagebuch.json` tragen das schon als `"version": 1`. Markdown-Dateien (Listen, Tagebuch-Monate) bekommen ein Feld `format:` im Dateikopf erst ab Format 2. Fehlt es, gilt 1. So mussten die echten Dateien in Drive nicht angefasst werden.
- Ändert sich das Format: `FORMATVERSION` erhöhen und einen Schritt „alt → neu“ in die passende Tabelle eintragen (`META_MIGRATIONEN`, `TAGEBUCH_MIGRATIONEN`, `MARKDOWN_MIGRATIONEN`). Ältere Dateien werden beim Lesen Schritt für Schritt umgebaut. Ein Test spielt das mit einer erfundenen Version 2 durch.
- Eine Datei mit **neuerer** Version (z. B. das iPhone hat schon eine neuere App) wird nie gelesen oder überschrieben. Der Abgleich hält an, bevor irgendetwas geschrieben wird, und sagt: App neu laden. Ein ZIP-Import mit neuerem Format wird ebenso abgelehnt.
- Lokale Datenbank (Dexie): Die Zahl in `version(n)` ist ihre Formatversion. Die Regeln für neue Versionen stehen als Kommentar in `src/db/db.ts`.

**Kaputte Dateien in Drive** (`src/logik/abgleich/runde.ts`, Tests „Kaputte oder unerwartete Dateien“ in `runde.test.ts`)
- Gefundene Lücke, jetzt behoben: Eine beschädigte `_meta.json` wurde bisher still übergangen. Beim Zusammenführen galten dann die Listen im Papierkorb als „in Drive endgültig gelöscht“ und verschwanden.
- Jetzt gilt: Unlesbar ist eine Datei mit halbem oder falschem JSON oder mit einem Dateikopf, der mit `---` beginnt und nie endet. Eine solche Datei wird **zuerst** in den Drive-Ordner `_Sicherung/` kopiert (Name: Ortszeit + Pfad, z. B. `2026-11-24 11-11 Reise – Geld.md`). Danach wird vorsichtig zusammengeführt, wie bei leerem Drive: Nichts gilt als gelöscht. Erst am Ende der Runde ersetzt die App die kaputte Datei durch eine saubere. Gelingt die Kopie nicht, bricht die Runde ab und nichts wird verändert.
- Das Wolken-Symbol zeigt dann ein Warnzeichen und einen Hinweis mit Dateiname, Grund und Ort der Kopie. Der Hinweis bleibt auch nach einem Neustart, bis du auf „Verstanden“ tippst. Den Ordner `_Sicherung/` liest und löscht die App nie.
- Im Browser prüfen (nur Entwicklung): Mit `gedankenwelt.testdrive = 1` steht das simulierte Drive als `window.gedankenweltTestDrive` bereit, z. B. `gedankenweltTestDrive.bearbeiteVonHand('_meta.json', () => '{ kaputt')`.

**Speicher voll und Fehler der Browser-Datenbank** (`src/logik/speicherfehler.ts` mit Tests, `src/db/speicher.ts`, `src/ui/SpeicherWarnung.tsx`, `src/ui/SpeicherStand.tsx`)
- Gefundene Lücke, jetzt behoben: Schlug das Speichern fehl, stand das bisher nur in der Entwicklerkonsole. Die Änderung war nach dem Schließen weg, ohne dass man es merkte.
- Jetzt erscheint oben eine rote Warnleiste mit der Ursache (z. B. „Speicher auf diesem Gerät ist voll“) und zwei Knöpfen: **Als ZIP sichern** und **Erneut speichern**. „Erneut speichern“ schreibt den ganzen Stand aus dem Arbeitsspeicher in einem Rutsch neu. Klappt das nicht, bleibt der alte Inhalt vollständig erhalten. Die Leiste bleibt, bis das Speichern gelungen ist.
- Kann die App beim Start ihre Daten nicht laden, startet sie gar nicht erst, also auch kein Abgleich, der etwas überschreiben könnte. Es erscheint eine Erklärung je nach Ursache: Datenbank von neuerer App-Version, Speicher voll, privates Fenster bzw. Website-Daten blockiert, sonstiges. Ein Fehler beim Start des Abgleichs verdeckt die App nicht mehr.
- Einstellungen → Daten → **Speicher auf diesem Gerät**: zeigt, ob der Browser die Daten dauerhaft aufbewahrt, wie viel belegt und frei ist, und hat einen Knopf „Dauerhaft erlauben“. Ohne Drive-Verbindung steht dort die Warnung, regelmäßig als ZIP zu exportieren.
- Geprüft in der Vorschau: voller Speicher (nachgestellt), Warnleiste, „Erneut speichern“, Speicher-Zeile. Nicht im Browser geprüft: die Startmeldung (nur per Test), weil man dafür die Datenbank der Vorschau dauerhaft verstellen müsste.

**Durchsicht: Wo werden Daten gelöscht oder überschrieben?** (Stand 24. Nov 2026)

| Stelle | Was passiert | Randfälle und Schutz | Ergebnis |
|---|---|---|---|
| Notiz/Liste löschen | landet im Papierkorb (`geloescht` mit Zeitstempel) | wiederherstellbar, wandert so auch nach Drive | in Ordnung |
| Papierkorb leeren | endgültig weg, auf allen Geräten | Bestätigungsdialog | in Ordnung |
| Papierkorb nach 30 Tagen (beim Start und beim Abgleich) | endgültig weg | Geht die Uhr des Geräts weit vor, verschwindet der Papierkorb zu früh. Betrifft nur schon Gelöschtes, darum hingenommen. | hingenommen |
| Abgleich übernimmt das Ergebnis (`uebernimmAbgleich`) | entfernt lokal, was nach dem Zusammenführen fehlt | „Fehlt in Drive“ gilt nur als gelöscht, wenn es seit dem letzten Abgleich unverändert war, und landet dann im Papierkorb. Ist Drive leer, eine Datei kaputt oder kein gemeinsamer Stand da, wird nichts als gelöscht gedeutet (Tests in `runde.test.ts`). | in Ordnung, Lücke bei kaputter `_meta.json` behoben (siehe oben) |
| Abgleich löscht Dateien in Drive | doppelte Dateien, Dateien gelöschter Listen, leere Ordner | Erst ganz am Ende der Runde, wenn alles andere geschrieben ist. Inhalte gelöschter Listen stehen dann schon in `_papierkorb.md`. Ordner mit `_` (z. B. `_import`, `_Sicherung`) werden nie angefasst. Abbruch an jeder Stelle getestet. | in Ordnung |
| Abgleich überschreibt Dateien in Drive | neuer Inhalt | Versionsprüfung: Hat ein anderes Gerät dazwischen geschrieben, beginnt die Runde neu. Unlesbare Dateien werden vorher gesichert, neuere Formate nie überschrieben. | in Ordnung |
| ZIP-Import | ersetzt alles auf dem Gerät | Bestätigungsdialog. Unlesbare ZIP oder neueres Format: Abbruch vor dem Ersetzen. Ersetzen in einem Rutsch (Transaktion). Mit Drive verbunden wird danach nur vereinigt. | **ergänzt:** automatische ZIP-Sicherung davor (Einstellungen → Daten → „Automatische Sicherung“) |
| „Neu aus Drive laden“ | leert das Gerät, lädt aus Drive | Bestätigungsdialog warnt bei nicht hochgeladenen Änderungen | **ergänzt:** startet nicht ohne Internet (die App wäre sonst leer) und legt vorher eine automatische ZIP-Sicherung an. Ohne gelungene Sicherung wird nichts verändert. |
| „Alle Daten löschen“ | leert alles | nur ohne Drive-Verbindung sichtbar, Bestätigungsdialog „lässt sich nicht rückgängig machen“ | in Ordnung (bewusst ohne Sicherung) |
| Mit Drive verbinden (Beispieldaten entfernen) | löscht nur erkannte Beispieldaten | ZIP-Sicherung vorher („Sicherung vom ersten Verbinden“) | in Ordnung |
| Trennen | vergisst Abgleich-Daten und Warteschlange | Notizen bleiben auf dem Gerät und in Drive. Beim erneuten Verbinden wird nur vereinigt. | in Ordnung |
| Import aus Apple Notizen rückgängig | entfernt die importierten Einträge | eigene Sicherung vor dem Import (README Abschnitt 10) | in Ordnung |
| Schreiben in die Browser-Datenbank | jede Änderung | Fehler werden jetzt angezeigt statt verschluckt (siehe oben) | behoben |

**Markdown-Anzeige und Links** (`src/ui/MarkdownAnzeige.test.tsx`, `src/logik/markdownLight.ts`)
- Die App fügt nirgends fremdes HTML ein (kein `innerHTML`, kein `dangerouslySetInnerHTML`, im ganzen Code gesucht). Notiztexte werden in Bausteine zerlegt und von React als Text gezeichnet. `<script>` und Ähnliches erscheint darum nur als sichtbarer Text.
- Tests mit bösartigen Texten prüfen das fertige HTML: `<script>`, `<img onerror=…>`, `<svg onload=…>`, `<iframe>`, `<style>`, `javascript:`/`data:`/`vbscript:`/`file:`-Links, Anführungszeichen in Adressen, Suchtreffer-Markierung.
- Anklickbar werden nur `http`, `https` und `mailto`. Das prüfen das Suchmuster und zusätzlich `istSichereAdresse`.
- Alle Links nach außen öffnen in einem neuen Tab mit `rel="noopener noreferrer"`: Notiz-Links, Kartenlink im Tagebuch, Anleitungs-Links beim Import (dort fehlte bisher `noopener`; `noreferrer` schloss es zwar schon ein, jetzt steht es einheitlich da).
- Tests für Oberflächen-Bausteine (`*.test.tsx`) laufen jetzt mit `npm test` mit.

**Anmelde-Token: Wo liegt er und warum dort?** (`src/db/anmeldung.ts`)
- Google gibt einer App ohne eigenen Server nur einen Zugangsschlüssel („Access Token“), der etwa **1 Stunde** gilt. Einen Schlüssel zum dauerhaften Verlängern („Refresh Token“) gibt es nicht. Die App speichert also nie etwas, das länger als eine Stunde Zugriff erlaubt.
- Berechtigungen so eng wie möglich: `drive.file` (nur Dateien, die die App selbst angelegt hat, nicht dein ganzes Drive) und `calendar.app.created` (nur der eigene Kalender „Gedankenwelt“).
- Abgewogen wurden drei Speicherorte:
  - **Nur im Arbeitsspeicher:** Nach jedem Neuladen wäre eine neue Anmeldung nötig.
  - **`sessionStorage`** (gilt nur, solange der Tab bzw. die App offen ist): Am iPhone und in der installierten App müsste die App bei jedem Start einmal zu Google und zurück springen. Das widerspricht „nicht ständig neu anmelden“ und ist am iPhone das unsicherste Stück der ganzen Anmeldung.
  - **`localStorage`** (bleibt auf dem Gerät): Gewinnt ein fremdes Skript Zugriff auf die Seite, könnte es den Schlüssel lesen. Es könnte dann aber ohnehin alles tun, was die App tut.
- **Entscheidung: `localStorage` bleibt.** Der Schutz kommt von der anderen Seite: Kein fremdes Skript darf in die Seite. Dafür sorgen die Markdown-Tests und die Content-Security-Policy unten. Der Schlüssel gilt höchstens eine Stunde und ist auf eigene Dateien beschränkt. „Trennen“ löscht ihn sofort.

**Content-Security-Policy** (`vite.config.ts`, nur in der veröffentlichten Version)
- GitHub Pages erlaubt keine eigenen Server-Kopfzeilen, darum steht die Regel als `<meta>` in der Seite. Erlaubt sind nur: eigene Dateien, Googles Anmeldebibliothek (`accounts.google.com/gsi`), die Google-Schnittstellen (`www.googleapis.com`), Schriften und Bilder aus der App selbst. Verboten sind eingebettete Skripte, Plugins (`object`) und Formulare. Dazu kommt `referrer: no-referrer`: Beim Klick auf einen Link erfährt die Zielseite nicht, woher man kommt.
- Nicht per `<meta>` möglich (Grenze von GitHub Pages): `frame-ancestors`, also Schutz davor, dass eine fremde Seite die App in einen Rahmen lädt. Für eine App ohne Knöpfe zum Bezahlen o. Ä. ist das ein geringes Risiko.
- Geprüft in der gebauten Version (Port 4173): Alle Seiten laden ohne Verstoß. Ein absichtlich eingeschleustes Skript wird blockiert. Mit echtem Google am Laptop geprüft am 25. Nov 2026: Abgleich und Kalender-Selbsttest laufen.

**Abhängigkeiten** (`npm audit`, 24. Nov 2026)
- Was die App im Browser mitbringt (`npm audit --omit=dev`): **0 bekannte Lücken.**
- 4 Meldungen „moderate“ betreffen nur das Bauwerkzeug: `vite-plugin-pwa` → `workbox-build` → `glob`/`minimatch`. Sie laufen nur beim Bauen auf dem Laptop bzw. bei GitHub, mit eigenen Dateien, und landen nicht in der App. Die angebotene „Reparatur“ (`npm audit fix --force`) wäre ein Rückschritt auf `vite-plugin-pwa` 1.1.0 und könnte Offline-Betrieb und Updates verändern. Darum **nicht** eingespielt. Wieder prüfen, sobald `vite-plugin-pwa` eine neuere Version hat.
- Gefahrlos aktualisiert: `vitest` 5.1.0 → 5.1.1 (nur Tests).

**Keine Geheimnisse und keine echten Daten** (24. Nov 2026)
- Im Repository und im ganzen Git-Verlauf gesucht: keine `.env`-Datei, kein Client-Secret (`GOCSPX-…`), kein Google-Token (`ya29.…`), keine privaten Schlüssel, keine echten E-Mail-Adressen (nur erfundene wie `…@group.calendar.google.com` in Tests). Alle Commits tragen nur die noreply-Adresse.
- In der gebauten App: nur die öffentliche Client-ID (darf drinstehen). Simuliertes Drive und simulierter Kalender sind nicht enthalten.
- `import-beispiele/` steht in `.gitignore` und ist leer. `src/logik/import/testdaten/` enthält nur die erfundenen Dateien aus Phase 4.

### Etappe B: Ergebnisse

**Ende-zu-Ende-Tests mit Playwright** (`e2e/`, Einstellungen in `playwright.config.ts`)
- Playwright steuert einen echten Browser durch die App, tippt, klickt und prüft, was zu sehen ist. Es ist nur ein Entwicklungsbaustein und landet nicht in der App.
- Starten: `npm run test:e2e` (beide Durchläufe) oder `npm run test:e2e -- --project=desktop` (nur Chromium). Die Tests starten ihre eigene Entwicklungsversion auf Port **5174**, ein laufendes `npm run dev` (5173) stört also nicht.
- Zwei Durchläufe: `desktop` (Chromium, Laptop-Größe) und `iphone` (WebKit, Größe eines iPhone 15).
- Jeder Test beginnt mit leerem Browser und schaltet simuliertes Drive und simulierten Kalender ein (`e2e/hilfen.ts`). Echtes Google wird nie berührt, echte Notizen kommen nie vor.
- Schlägt ein Test fehl, liegt unter `test-results/` eine Aufzeichnung (ansehen mit `npx playwright show-trace <Datei>`). Der Ordner steht in `.gitignore`.
- Der Offline-Test läuft gegen die gebaute Version (Port **4174**, Ordner `dist-e2e/`, steht in `.gitignore`), weil nur sie einen Service Worker hat. Playwright baut sie dafür bei jedem Lauf selbst (dauert etwa 20 Sekunden).
- Durchläufe: `desktop`, `iphone` (alle Tests außer Offline) sowie `offline-desktop`, `offline-iphone`.
- Das simulierte Drive lebt nur im Arbeitsspeicher. Die Abgleich-Tests wechseln darum die Seite mit `gehe()` (nur der Teil hinter `#`), nie mit Neuladen.
- Daten in Tests werden ab „heute“ gerechnet (`datumIn()`), damit die Tests an jedem Tag und bei GitHub laufen.

| Datei | Was geprüft wird |
|---|---|
| `schreiben.spec.ts` | 1× / 2× Enter, keine leeren Notizen, bleibt nach Neuladen, Zusammenführen mit Rücktaste, Teilen mitten im Text |
| `suche.spec.ts` | Tippfehler, Markierung, Sprung zur Notiz, kein Treffer, Suche leeren |
| `tags-filter.spec.ts` | Tag-Dropdown (Vorschlag, Enter, Escape, Tag-Knopf), Suchfilter Liste/Tag/Aufgaben/Datum |
| `aufgaben.spec.ts` | `[ ] ` wird Kästchen, Abhaken, tägliche Wiederholung mit Rückgängig, Priorität reihum, Stand, „Alle Aufgaben“ mit Chips, To-do-Box |
| `welt.spec.ts` | Liste und Unterliste anlegen, Kacheln, Pfad, Anheften, Notiz mit Namen auf/zu, Verschieben, Papierkorb (löschen, wiederherstellen, leeren) |
| `import.spec.ts` | Kurzbefehl-Dateien: Vorschau, Nachfrage ohne Google, Import, Suche, To-dos, Rückgängig. Weg C (Text einfügen) |
| `tagebuch.spec.ts` | Überschrift, Ort mit Kartenlink, Bewertung, Gewohnheit, Text, Startseiten-Karte, Schreibimpulse (übernehmen, andere Frage, eigene), vorheriger Tag, Monat |
| `darstellung.spec.ts` | Hell/Dunkel umschalten, bleibt nach Neuladen |
| `offline.spec.ts` | App startet ohne Internet, Geschriebenes bleibt |
| `abgleich.spec.ts` | Notiz landet in Drive, Änderung in Drive kommt an, kaputte `_meta.json` (Kopie in `_Sicherung/`, Hinweis, „Verstanden“), Erinnerung wird Termin und verschwindet nach Abhaken |
| `bedienbarkeit.spec.ts` | axe-Prüfung aller Hauptseiten (Hell/Dunkel), Fokusrahmen, Dialog per Tastatur, „1 Eintrag“ (seit Schritt 5) |

- Ergebnis 25. Nov 2026: **31 Tests, je in Chromium und WebKit, 62 von 62 bestanden**. Die Chromium-Läufe zweimal hintereinander ohne Ausreißer.
- Beim Schreiben der Tests aufgefallen, aber gewollt: Mehrzeilige Notizen klappen beim Verlassen zu. Bei offener Tag-Liste übernimmt Enter den Tag. Eine wiederkehrende Aufgabe bleibt nach dem Abhaken offen und springt aufs nächste Datum. Am Handy stehen die Knöpfe nur an der Notiz mit dem Cursor.
- Für Schritt 5 (Texte) vorgemerkt: Einstellungen → Papierkorb zeigt „1 Einträge“ statt „1 Eintrag“.

**Gefundener Safari-Fehler, behoben** (`src/ui/Schreibbereich.tsx`)
- Am Handy erscheinen die Knöpfe einer Notiz nur, solange der Cursor in ihr steht. In Safari wird ein angetippter Knopf nicht selbst aktiv, darum verlor das Textfeld beim Antippen zuerst den Cursor. Die Knöpfe verschwanden, der Tipp ging ins Leere. Betroffen waren **„In den Papierkorb“** und **„Verschieben nach …“**. Tag-, Aufgaben-, Prio- und Termin-Knopf hielten den Cursor schon fest.
- Jetzt halten alle Knöpfe an der Notiz den Cursor fest. Chrome war nicht betroffen, weil es den Knopf selbst aktiv macht.

**WebKit am Laptop**
- Chromium und WebKit liegen in `~/.cache/ms-playwright`. WebKit brauchte zwei Ubuntu-Bausteine, die Massimo am 25. Nov 2026 installiert hat (`sudo apt-get install libevent-2.1-7t64 libmanette-0.2-0`). Auf einem neuen Laptop wieder nötig.
- Bei GitHub Actions installiert `npx playwright install --with-deps` die Bausteine selbst.

**Ende-zu-Ende-Tests bei GitHub** (`.github/workflows/veroeffentlichen.yml`)
- Bei jedem Push auf `main`: Logik-Tests, dann `npx playwright install --with-deps chromium webkit` und `npm run test:e2e`, erst danach bauen und veröffentlichen. Schlägt ein Test fehl, wird nicht veröffentlicht.
- Bei GitHub gilt `CI`: jeder fehlgeschlagene Test bekommt einen zweiten Versuch, falls er nur zufällig zu langsam war. Die Meldungen erscheinen direkt in der Übersicht des Laufs.
- Schlägt ein Test fehl, liegen die Aufzeichnungen 7 Tage lang auf der Seite des Laufs unter „Artifacts“ (`e2e-ergebnisse`). Herunterladen, entpacken, ansehen mit `npx playwright show-trace <trace.zip>`.
- Am Laptop mit `CI=1 npm run test:e2e` vorab geprüft: 62 von 62.
- Erster Lauf bei GitHub (25. Nov 2026) scheiterte am Offline-Test: Ein Neuladen direkt nach dem Tippen schnitt den letzten Tastendruck ab, weil das Speichern ein paar Millisekunden dauert. Kein Fehler der App (sie speichert jeden Tastendruck sofort), sondern ein zu schneller Test. Seitdem laden alle Tests mit `ladeNeu()` neu, das vorher auf die Browser-Datenbank wartet. Am Laptop unter Last geprüft (dreifach, 12 Browser gleichzeitig: 186 von 186).
- Zweiter Lauf bei GitHub: 386 Logik-Tests und 62 Ende-zu-Ende-Tests bestanden, veröffentlicht. Ein ganzer Lauf dauert jetzt etwa 2 Minuten.
- Neue Ende-zu-Ende-Tests, die neu laden: immer `ladeNeu(page)` statt `page.reload()` verwenden.

**Bedienbarkeit** (25. Nov 2026, PHASE-6.md Abschnitt 5)

*Kontraste* (`werkzeuge/kontraste.mjs`, Aufruf `node werkzeuge/kontraste.mjs`)
- Das Skript liest die Farben oben aus `src/ui/stil.css` und misst 114 Paare aus Schrift und Fläche, die in der App wirklich vorkommen (Hell, Dunkel, Tagebuch Papier und Kerzenlicht). Grenzen nach WCAG AA: Text 4,5 : 1, Bedienelemente und Fokusrahmen 3 : 1. Fällt ein Paar durch, endet es mit Fehlercode 1.
- Vorher fielen 25 Paare durch, vor allem die graue Nebeninfo `--meta` (Datum, Herkunft unter To-dos, Zähler) mit 2,6 bis 4,1. Dazu kamen das rote Kalenderblatt „überfällig“ (3,9), im Dunkeln „bald“ und der Filter-Chip, im Tagebuch „Papier“ die gedämpfte Schrift und der Akzent.
- Massimo hat Variante A gewählt: Jede Farbe wird nur so weit dunkler bzw. heller, bis sie 4,5 : 1 schafft. Der Farbton bleibt. Geändert: `--meta` (hell `#6e6d67`, dunkel `#989690`), `--ueberfaellig-grund` `#de3534`, dunkel `--gedaempft` `#a4a29a` und `--bald-grund` `#804c0b`, `--tb-gedaempft` `#6c5f53`, `--tb-meta` (hell `#716456`, dunkel `#928675`), `--tb-akzent` hell `#97543e`. Danach: 0 Paare unter der Grenze.
- Neue Farben bitte mit dem Skript prüfen. Neue Paare (welche Schrift auf welcher Fläche) unten im Skript eintragen.

*Bildschirmleser* (`e2e/bedienbarkeit.spec.ts`, läuft mit `npm run test:e2e` und bei GitHub)
- `@axe-core/playwright` prüft alle Hauptseiten in Hell und Dunkel: Start, Liste, Aufgaben, Gedankenwelt, Tagebuch, Einstellungen, Import, Papierkorb. Die Kontrastregel von axe ist dort aus, weil das Skript oben genauer misst.
- Gefunden und behoben: Es fehlte ein Hauptbereich (`<main>`, `src/ui/App.tsx`), und Start und Tagebuch hatten keine Hauptüberschrift. Beide haben jetzt eine `<h1>` mit der Klasse `nur-vorlesen`: unsichtbar, aber vorgelesen. Knöpfe ohne Namen, Felder ohne Beschriftung o. Ä. fand axe nicht.

*Tastatur und Fokus*
- Von Hand geprüft: Mit Tab erreicht man auf der Startseite alle Knöpfe und Links in sinnvoller Reihenfolge. Alle bekommen den violetten Fokusrahmen (`:focus-visible`). Textfelder zeigen statt eines Rahmens den Cursor. Escape schließt alle Dialoge, Menüs, die Tag-Liste und die Suche.
- Verbessert (`Dialog` in `src/ui/Bausteine.tsx`): Tab bleibt im offenen Dialog. Nach dem Schließen kehrt der Fokus zum auslösenden Knopf zurück. In Textfelder kehrt er bewusst nicht zurück, sonst springt am iPhone die Tastatur auf.
- Test: Fokusrahmen sichtbar, Dialog „Papierkorb leeren“ mit Enter öffnen, Fokus auf „Abbrechen“, Tab bleibt im Dialog, Escape schließt, Fokus zurück auf „Leeren“.

*Texte*
- Alle einzeiligen Texte aus `src/` per Skript gesammelt und gelesen, mehrzeilige stichprobenartig. Der Ton ist durchweg ruhig und einheitlich.
- Geändert (nach Massimos „go“): Einzahl statt fester Mehrzahl („1 Eintrag“, „1 Liste und 3 Notizen“, „von 1 Tag geschrieben“, gemeinsame Hilfe `src/logik/mehrzahl.ts`). Ohne Fachbegriffe: kein „JSON“, „Anmelde-Bibliothek“, „Drive API“, „Phase 1“ mehr in Meldungen. Erinnerungen „einschalten/ausschalten“ statt „aktivieren/deaktivieren“, wie schon „Abgleich einschalten“. „Gedanke des Tages“: Knopf „Wie darüber“ statt „Erben“.
- Bewusst gelassen: Texte im Bereich „Diagnose“ und reine Entwicklermeldungen (z. B. fehlende Client-ID), Fehlercodes in Klammern, das Wort „Markdown“. Gewohnheiten im Tagebuch heißen weiter „Aktivieren/Deaktivieren“ (nicht Teil der Liste).

- Ergebnis 25. Nov 2026: 34 Ende-zu-Ende-Tests, je in Chromium und WebKit, **68 von 68 bestanden**, dazu 386 Logik-Tests.

### Etappe C: Ergebnisse

**Leistung** (4. Dez 2026, PHASE-6.md Abschnitt 4)

*So wurde gemessen*
- Erfundener Testbestand: **20.000 Notizen in 300 Listen** (davon 1 Liste mit 2.000 Notizen, rund 70 Unterlisten, 10 % Aufgaben, 20 % mit Tag, 5 % lange mehrzeilige Notizen). Das Skript schreibt ihn direkt in die Browser-Datenbank eines eigenen, unsichtbaren Test-Browsers. Skript und Daten liegen nur im Scratchpad auf dem Laptop, **nicht im Repo**. Echte Notizen und echtes Google kommen nicht vor.
- Gemessen wird auf eigenen Ports, damit nichts in die echten Daten gerät: gebaute Version auf **4175** (`.claude/launch.json`: `gedankenwelt-leistung`), Abgleich mit simuliertem Drive in der Entwicklungsversion auf **5175** (`gedankenwelt-leistung-dev`). Gemessen wurde mit Chromium am Laptop.
- „Je Tastendruck“ heißt: von der Eingabe bis zum nächsten gezeichneten Bild.

| Messung | Ziel | Vorher | Nachher |
|---|---|---|---|
| Start der App mit 20.000 Notizen (bis die Startseite steht) | unter 2 s | 1,45 s | 1,2–1,3 s |
| Suche je Tastendruck (Mittel / langsamster) | unter 100 ms | 40 / 88 ms | 30 / 72 ms |
| Scrollen in der Liste mit 2.000 Notizen | flüssig | 18 ms je Bild, kein Ruckler über 50 ms | unverändert |
| **Tippen in der Liste mit 2.000 Notizen**, je Buchstabe (Mittel / langsamster) | flüssig | **196 / 391 ms** | **25 / 45 ms** |
| Tippen in einer normalen Liste (55 Notizen) | flüssig | 16 ms | 17 ms |
| Liste mit 2.000 Notizen öffnen | – | 0,85 s | 0,75 s |
| Andere Seiten öffnen (Gedankenwelt, Alle Aufgaben, normale Liste) | – | 10–95 ms | unverändert |
| Abgleich: 5 Listen geändert, rund 45 Tastendrücke | gebündelt | 1 Runde, 4 s nach dem letzten Tastendruck, 5 Dateien geschrieben | unverändert |
| Abgleich: erster Abgleich (alles hochladen) | – | 303 Dateien, 53 Ordner, 0,6 s (simuliertes Drive) | unverändert |
| Abgleich: Runde ohne Änderung (alle 2 Minuten) | – | 2 Drive-Zugriffe, App einmal etwa 0,2 s blockiert | unverändert |

*Gefundener Engpass, behoben* (`src/ui/Schreibbereich.tsx`)
- Beim Tippen zeichnete React bei **jedem Buchstaben alle Notizen der Liste** neu. Bei 2.000 Notizen spürbar (0,2–0,4 s je Buchstabe). Zusätzlich zählte die App bei jedem Buchstaben die Tags aller 20.000 Notizen, obwohl sie die nur für die Tag-Liste braucht.
- Ursache, gefunden mit einem CPU-Profil: Die Ziehen-Bibliothek (`dnd-kit`) bekam bei jedem Zeichnen neue Einstellungen („Ziehen startet nach 4 Pixeln“, „nur senkrecht“) und eine neue Reihenfolge-Liste. Für sie sah das jedes Mal nach einer Änderung aus, also zeichnete sie alle Blöcke neu.
- Jetzt: Einstellungen fest angelegt, Reihenfolge nur neu, wenn sie sich wirklich ändert, jeder Notiz-Block wird nur neu gezeichnet, wenn sich **seine** Angaben ändern (`memo`), Tags werden nur gezählt, solange die Tag-Liste offen ist.
- Neuer Ende-zu-Ende-Test „Notiz per Ziehen am Griff umsortieren“ (`e2e/schreiben.spec.ts`, nur Laptop), weil Ziehen bisher ungetestet war.

*Bewusst nicht geändert*
- Eine Liste mit 2.000 Notizen braucht zum Öffnen etwa 0,75 s, weil alle Notizen auf einmal gezeichnet werden. Schneller ginge es nur, wenn bloß der sichtbare Teil gezeichnet würde („Virtualisierung“). Das wäre ein großer Umbau mit Risiken für Cursor, Ziehen und Sprünge aus der Suche. Bei normalen Listengrößen (unter 200 Notizen) ist das Öffnen unter 0,1 s. Darum nicht gemacht.
- Die Abgleich-Runde ohne Änderung blockiert die App mit 20.000 Notizen einmal für etwa 0,2 s (gemessen in der Entwicklungsversion, die gebaute ist schneller). Alle 2 Minuten ist das vertretbar.

**Diagnose-Bericht** (4. Dez 2026, PHASE-6.md Abschnitt 6)

*Bedienung:* Einstellungen → ganz unten **Diagnose** → **Bericht kopieren**. Der Bericht landet in der Zwischenablage und steht zum Nachlesen auch auf der Seite. Wenn am Einrichtungstag etwas hakt: Bericht kopieren und in den Chat mit Claude einfügen.

*Was drinsteht:*
- App: Versionsstand (Bauzeitpunkt, bei GitHub dazu die Commit-Kennung), Entwicklungs- oder veröffentlichte Version
- Gerät: Browser, als App installiert ja/nein, online, Offline-Betrieb bereit, Sprache, Zeitzone
- Speicher: dauerhaft erlaubt, belegt/frei, **Anzahl** Notizen, Aufgaben, Listen, Tagebuchtage, Papierkorb
- Anmeldung: Status, Konto bekannt ja/nein, Schlüssel gültig bis, Berechtigung Drive/Kalender
- Abgleich: Zustand und Meldung, letzter Abgleich, Länge der Warteschlange, beschädigte Dateien ja/nein, Erinnerungen, Hinweis zum Kalender, Testbetrieb
- Selbsttests: letztes Ergebnis von „Drive-Zugriff prüfen“ und „Kalender-Selbsttest“ (mit fehlgeschlagenem Schritt)
- Die letzten 20 Fehlermeldungen (neueste zuerst) und das Anmelde-Protokoll

*Was nie drinsteht:* Notiz- und Tagebuchtexte, Listen- und Dateinamen, die E-Mail-Adresse, Zugangsschlüssel.
- Der Bericht bekommt gar keine Notizen, nur Anzahlen (`src/db/diagnoseDaten.ts`).
- Alle freien Texte laufen durch `bereinige` (`src/logik/diagnose.ts`): E-Mail-Adressen, Google-Schlüssel, Text in Anführungszeichen (dort stehen in Meldungen Listen- und Dateinamen) und Pfade zu `.md`-Dateien werden ersetzt, lange Texte gekürzt. Der Hinweis auf beschädigte Drive-Dateien nennt Dateinamen und erscheint darum nur als „ja/nein“.
- Tests: `src/logik/diagnose.test.ts` (erfundene private Angaben in jedem freien Feld, keine davon im Bericht) und `e2e/diagnose.spec.ts` (Notiz schreiben, Bericht kopieren, Zwischenablage enthält die Notiz nicht).

*Fehlerprotokoll* (`src/db/fehlerprotokoll.ts`): Die App merkt sich die letzten 20 Fehler im `localStorage` dieses Geräts, schon bereinigt. Quellen: Speichern in der Browser-Datenbank, Abgleich, Kalender, Start der App, Kalender-Selbsttest und unerwartete Fehler. Derselbe Fehler innerhalb einer Minute zählt nur einmal. Nach dem Kopieren lässt sich die Liste mit „… Fehlermeldungen vergessen“ leeren.

*Kopieren:* Erst über die Zwischenablage-Schnittstelle der Browser. Verweigert der Browser sie (so in der Vorschau der Claude-App), nimmt die App den älteren Kopierbefehl. Klappt beides nicht, sagt die Meldung, dass man den Bericht von Hand markieren soll. Am echten iPhone geprüft am 4. Dez 2026: Kopieren und Einfügen klappen.

### Zusammenfassung Phase 6 (21. Dez 2026)

Phase 6 hat keine neuen Funktionen gebracht, sondern die App für den echten Einsatz abgesichert. Einzelheiten stehen jeweils in „Etappe A/B/C: Ergebnisse“ oben.

**Gefundene und behobene Fehler**
- Eine beschädigte `_meta.json` in Drive wurde still übergangen; dabei konnten Listen aus dem Papierkorb als „endgültig gelöscht“ verschwinden (Etappe A).
- Schlug das Speichern im Browser fehl, merkte man es nicht – die Änderung war nach dem Schließen weg. Jetzt gibt es eine Meldung (Etappe A).
- Safari: „In den Papierkorb“ und „Verschieben nach …“ an einer Notiz reagierten am Handy nicht (Etappe B).
- Bedienbarkeit: fehlender Hauptbereich und fehlende Hauptüberschriften, mehrere Farben unter dem Mindestkontrast (WCAG AA), „1 Einträge“ (Etappe B).
- Tippen in einer Liste mit 2.000 Notizen war zäh: 196 ms je Buchstabe, jetzt 25 ms (Etappe C).
- iPhone: Datum und Uhrzeit im Eingabe-Blatt ließen sich nicht leeren, jetzt mit „ד (Einrichtungstag, 4. Dez 2026, Abschnitt 16).

**Was jetzt zusätzlich schützt**
- Formatversion in allen Drive-Dateien: Eine ältere App überschreibt nie Dateien einer neueren.
- Unlesbare Dateien in Drive werden nicht überschrieben, sondern gemeldet und gesichert.
- Content-Security-Policy: Die veröffentlichte App darf nur mit Google reden und keine fremden Skripte laden.
- 74 Ende-zu-Ende-Tests (Chromium und WebKit) laufen bei jedem Hochladen; schlägt einer fehl, wird nicht veröffentlicht. Dazu 393 Logik-Tests.
- Diagnose-Bericht mit Fehlerprotokoll (ohne Notizinhalt) und die Anleitung für den Einrichtungstag (Abschnitt 9).

**Messwerte** (20.000 erfundene Notizen, Chromium am Laptop): Start 1,2–1,3 s (Ziel unter 2 s), Suche 30 ms je Tastendruck (Ziel unter 100 ms), Scrollen flüssig, Tippen 25 ms je Buchstabe. Tabelle unter „Etappe C: Ergebnisse“.

**Sicherheitsdurchsicht**
- Was die App im Browser mitbringt: **0 bekannte Lücken** (`npm audit --omit=dev`, erneut geprüft am 21. Dez 2026).
- Markdown-Anzeige gegen eingeschleustes HTML und Skripte getestet; Anmelde-Schlüssel in `localStorage` bewusst belassen und begründet; keine Geheimnisse und keine echten Notizen im Repo oder im Git-Verlauf.
- Nur in den Bauwerkzeugen (laufen beim Bauen am Laptop und bei GitHub, landen nicht in der App): die bekannten Meldungen zu `glob`/`minimatch` (moderat) und **neu seit dem 24. Nov 2026** eine als „kritisch“ eingestufte Meldung zu `cross-spawn` (über `vite-plugin-pwa` → `workbox-build` → `glob`). Sie betrifft nur Windows. Am 21. Dez 2026 mit `npm audit fix` (ohne `--force`) behoben: `cross-spawn` 7.1.2, nur `package-lock.json` geändert; alle Tests und das Bauen bestehen. Übrig sind die 4 moderaten Meldungen zu `glob`/`minimatch`.

**Weiterhin ungetestet**
- Echte Exportdateien aus Apple Notizen, der Kurzbefehl, die Dateiauswahl am iPhone und importierte Notizen im echten Drive – das ist Teil 2 des Einrichtungstags (Abschnitt 9).
- Benachrichtigungen am Laptop (bewusst nicht eingerichtet).
- Sehr große Listen (2.000 Notizen) öffnen in etwa 0,75 s; schneller ginge nur mit einem großen Umbau, bewusst nicht gemacht.
- Bewusst so: Wird dieselbe Notiz auf zwei Geräten gleichzeitig geändert, gewinnt die neuere Fassung; eine Konflikt-Kopie gibt es nicht.

## 16. Wünsche aus dem Alltag (ab 4. Dez 2026)

Vor Etappe C von Phase 6 eingeschoben: Verbesserungen, die Massimo beim Benutzen aufgefallen sind. Danach geht es mit Etappe C weiter (Abschnitt 15).

### Paket 1 – erledigt am 4. Dez 2026
- **Rückfrage beim Papierkorb:** Der Papierkorb-Knopf an einer Notiz fragt jetzt nach („In den Papierkorb?“). Erst mit „In den Papierkorb“ kommt sie weg, „Abbrechen“ lässt sie stehen.
- **Tagebuch, „Neue Gedanken“:** Neu angelegte To-dos zählen dort nicht mehr mit. Abgehakte To-dos stehen weiter unter „Erledigt“. Gelöschte Notizen verschwinden aus der Zeile von selbst (sie wird immer frisch berechnet, nie gespeichert).
- **Aufgeklappte Notizen merken:** Eine Notiz mit Namen, die du von Hand aufklappst, bleibt aufgeklappt, auch nach Seitenwechsel und Neustart, bis du sie zuklappst. Das gilt **nur auf diesem Gerät** (Browser-Speicher, `src/ui/aufgeklappt.ts`), geht nicht nach Drive und ändert kein Dateiformat. Laptop und iPhone merken sich das also jeweils selbst.

### Paket 2 – erledigt am 4. Dez 2026: To-dos von der Gedankenwelt getrennt
- **Gedankenwelt = nur Gedanken.** To-dos stehen nicht mehr in den Listen (auch nicht im Tagebuch) und zählen in den Kacheln nicht mit. Der Knopf „Zur Aufgabe machen“ ist weg. Wer in einer Liste „[ ] “ tippt, macht trotzdem ein To-do: Es bleibt stehen, solange der Cursor drin ist, verschwindet beim Verlassen und eine Meldung sagt „Liegt jetzt bei den Aufgaben“.
- **Eingabe-Blatt** (`src/ui/AufgabenBlatt.tsx`, Entwurf B): „+ Neu“ auf der Startseite und im Dashboard öffnet es. Felder: Text, Fällig (Heute, Morgen, In 1 Woche, Datum), Uhrzeit, Erinnerung (nur mit Uhrzeit), Priorität, Liste, Wiederholung (auch „Benutzerdefiniert …“). Beim Anlegen fehlt „Stand“, neue To-dos beginnen offen. Enter legt an, Umschalt+Enter macht eine neue Zeile. Übernommen wird erst mit „Anlegen“ bzw. „Speichern“.
- **Ändern:** Ein Tipp auf den Text eines To-dos (Startseite, Dashboard oder Suchtreffer) öffnet dasselbe Blatt mit „Stand“ und „Löschen“ (mit Rückfrage, landet im Papierkorb). Bei erledigten To-dos (nur über die Suche erreichbar) steht dort „Wieder öffnen“.
- **Liste als Kategorie** (Variante 1): Jedes To-do gehört weiter zu einer Liste, Vorgabe „Eingang“. Im Dashboard filtern Chips nach Liste (erscheinen ab zwei Listen mit offenen To-dos); „Neu“ schlägt dann die gewählte Liste vor.
- **Handy:** Alle Tippflächen im Blatt sind mindestens 44 Pixel hoch. Das Blatt nutzt am Handy fast die ganze Höhe.
- **Nachtrag 4. Dez 2026 (gefunden am echten iPhone):** „Zurücksetzen“ im Datumsrad des iPhones springt nur auf den Wert beim Öffnen zurück, leert das Feld also nicht. Darum steht neben Datum und Uhrzeit jetzt ein **„ד** zum Leeren; „Datum entfernen“ nimmt die Uhrzeit mit. Test: `e2e/aufgaben.spec.ts` („Datum und Uhrzeit lassen sich mit „ד wieder leeren“).
- **Speicherformat unverändert:** To-dos bleiben Notizen mit Aufgaben-Merkmal (`speichereAufgabe` in `src/db/aktionen.ts`). Ausgeblendet wird nur in der Oberfläche (`sichtbareNotizenVon`).
- Achtung beim Import: Checklisten aus Apple Notizen werden To-dos und stehen dann nur bei den Aufgaben (Massimo hat solche Listen nicht).
- Tests: Ende-zu-Ende-Tests für Aufgaben neu geschrieben (`e2e/aufgaben.spec.ts`), Erinnerung, Import und Suche angepasst. 70 von 70 bestanden (Chromium und WebKit), dazu 386 Logik-Tests. Nicht am echten iPhone geprüft.
