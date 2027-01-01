# Meta Prompt: UI Bausteine für Storybook nach Atomic Design

## Was dieser Text ist

- **Ein Rahmen für das AI Werkzeug, kein Gesetz.** Er sagt, was am Ende im Storybook stehen soll und woran man einen guten Baustein erkennt. Wie das Werkzeug dorthin kommt, entscheidet es selbst.
- **Ihr müsst nicht beurteilen, ob ein Molekül gut gebaut ist.** Das Werkzeug prüft sein Ergebnis selbst und bessert nach.
- **Es entsteht nur das UI, das eure App nicht kennt:** Atome, Moleküle und die Organismen, die jede App braucht, vor allem Navigation und Dialoge.
- **Die Architektur baut ihr selbst:** Pages, Routen, Features, API Calls, State, und alle Formulare und Listen eurer Daten.
- **Alle Namen in diesem Text sind Beispiele.** `Workout`, `Restaurant`, `Order` stammen aus zwei Übungs Apps. Eure App steht nur im Kopf des Prompts.

## So verwendet ihr ihn

0. Installiert Storybook selbst, siehe „Bevor ihr den Prompt startet".
1. Legt diese Datei in euer Frontend Projekt, zum Beispiel als `docs/storybook-bausteine.md`.
2. Füllt im Abschnitt „Der Prompt" den Block PROJEKT aus.
3. Sagt eurem Werkzeug: „Lies `docs/storybook-bausteine.md` ganz und führe den Prompt darin aus."

Das Werkzeug braucht die ganze Datei, nicht nur den Prompt: Die Vorlagen und Tabellen darüber zeigen ihm, wie ein Baustein aussehen soll.

## Bevor ihr den Prompt startet

Storybook installiert ihr selbst, so wie ihr auch das Frontend Projekt selbst anlegt. Das Werkzeug füllt es danach mit Leben.

```
cd workout-app
npm create storybook@latest
npx storybook add @storybook/addon-themes
npm run storybook
```

Der erste Befehl stellt fünf Fragen (Storybook 11):

| Frage | Vorgabe | Wählt |
|---|---|---|
| New to Storybook? | Yes | **No** |
| What configuration should we install? | Recommended | **Recommended** |
| Do you want AI features? | Yes | **No** |
| Upgrade to typescript@^7.1? | Yes | **Yes** |
| Install Playwright with Chromium now? | Yes | **Yes** |

- **Recommended** bringt Docs und die Tests der Stories mit. Eine Frage nach einzelnen Features gibt es nicht.
- **Der zweite Befehl** installiert das Paket für hell und dunkel. Er schreibt sehr viel Text mit „CSF Parsing error" ins Terminal und endet mit „Done!". Das ist in Ordnung. Den Schalter selbst richtet danach das Werkzeug ein.
- **Der dritte Befehl** startet Storybook. Öffnet im Browser `http://localhost:6006`. Seht ihr die drei Beispiele, ist alles bereit.
- **Es entsteht kein zweites Git.** Die Datei `.storybook/storybook.lock` ändert ihr nicht von Hand, sie gehört ins Repository.
- **Die erste Frage kommt nur beim ersten Mal** auf einem Rechner. Seht ihr nur vier Fragen, ist das in Ordnung.
- **Der erste Befehl startet Storybook am Ende selbst.** Dann läuft es schon, und ihr braucht den dritten Befehl erst beim nächsten Mal.
- **`package-lock.json` gehört ins Repository.** Die Installation trägt einige Pakete als `latest` ein. Erst die Lock Datei sorgt dafür, dass das ganze Team dieselben Versionen hat.

## So benutzt ihr das fertige Storybook

Das Storybook hat für jeden Baustein eine Seite „Docs". Mehr braucht ihr im Alltag nicht.

| Ihr wollt | So geht es |
|---|---|
| sehen, was ein Baustein kann | Seite Docs öffnen, oben steht in einem Satz, wofür er da ist |
| eine Prop ausprobieren | in der Tabelle unter dem ersten Bild umstellen, das Bild ändert sich |
| den Code haben | „Show code" unter dem Bild, kopieren, in euer Feature einfügen |
| alle Zustände sehen | auf der Seite nach unten scrollen, je Zustand ein Bild |
| hell und dunkel vergleichen | der Schalter oben in der Leiste |
| Farben und Abstände nachsehen | die Gruppe Design System ganz oben |

Ihr kopiert den Aufruf, nicht den Baustein. Der Baustein selbst liegt schon in eurem Projekt unter `src/components/`.

## Was am Ende im Storybook stehen soll

Das ist das Ziel. Alles andere in diesem Text dient nur dazu.

| Gruppe | Bausteine, in irgendeiner Form |
|---|---|
| Navigation | Kopf, Navigation am Desktop, Navigation am Handy |
| Über der Seite | Rückfrage vor einer Aktion, Rahmen für ein Formular, Panel von der Seite, Panel von unten |
| Eingabe | Formularfeld mit Label und Fehlermeldung, Suchfeld, Auswahl, Checkbox |
| Anzeige | Button, Chip oder Badge, Card, Avatar, Fortschritt, leerer Zustand, Ladezustand |
| Rückmeldung | Toast oder Meldung |

Zeigt euer Design einen dieser Bausteine nicht, entsteht er trotzdem, im Look eurer App. Zeigt es weitere, entstehen sie dazu.

## So läuft es ab

Ihr schickt den Prompt einmal ab. Danach arbeitet das Werkzeug in Runden, ohne euch:

1. **Einrichten.** Storybook habt ihr schon installiert. Das Werkzeug prüft das, löscht die Beispiele und richtet den Schalter für hell und dunkel ein.
2. **Design ansehen.** Aus Figma oder aus euren Screenshots, siehe unten.
3. **Bauen.** Atome holen, Moleküle und Organismen schreiben, je mit Stories.
4. **Prüfen.** Das Werkzeug liest seinen eigenen Code gegen die Liste im Prompt, startet das Storybook, sieht sich seine Stories als Bild an und vergleicht sie mit dem Design.
5. **Nachbessern** und wieder prüfen. Das ist eine Runde. In Probeläufen waren es vier bis fünf.
6. **Bericht.** Was gebaut ist, was ihr selbst baut, was sich je Runde geändert hat.

„Mehrmals iterieren" heißt also nicht, dass ihr den Prompt mehrmals abschickt. Das Werkzeug wiederholt Schritt 4 und 5 selbst.

## Woher das Werkzeug euer Design kennt

Ohne Vorlage rät das Werkzeug. Es gibt drei Wege, vom besten zum einfachsten:

| Weg | Was ihr tut | Grenze |
|---|---|---|
| Figma ist verbunden | den Link zur Datei in den Kopf schreiben | Im kostenlosen Plan von Figma darf das Werkzeug nur rund 20 Mal im Monat lesen. Es liest darum gezielt: einmal die Tokens, einmal je Seite mit Bausteinen, nie jeden Baustein einzeln |
| Screenshots | je Seite der Figma Datei ein Bild in den Ordner `design/` legen: Tokens, Atoms, Molecules, Organisms, dazu zwei bis drei Screens | Farben und Abstände liest das Werkzeug dann aus dem Bild. Schreibt die Tokens als Text dazu, wenn ihr sie habt |
| Das Werkzeug steuert den Browser | nur, wenn euer Werkzeug den Bildschirm bedienen darf | es öffnet Figma selbst und macht die Screenshots |

Der zweite Weg geht immer und reicht für ein gutes Ergebnis.

## Die eine Frage: Kennt der Baustein eure App?

| Antwort | Wer baut ihn | Wo er liegt |
|---|---|---|
| Nein. Er könnte so in jeder App stehen | das Werkzeug, er kommt ins Storybook | `src/components/` |
| Ja. Sein Name oder seine Props nennen etwas aus eurer Domäne | ihr, aus den Bausteinen des Storybook | `src/features/<name>/` |

Die Probe: Lässt sich der Baustein so benennen, dass kein Wort aus eurer Domäne vorkommt? `FormField` ja. `WorkoutForm` nein.

## Die Stufen, mit bekannten Beispielen

| Stufe | Was es ist | Bekannte Beispiele | Wo es liegt |
|---|---|---|---|
| Atom | kleinster Baustein, kommt fertig aus der Library | `Button`, `Input`, `Label`, `Checkbox`, `Badge`, `Avatar`, `Separator`, `Spinner` | shadcn: `src/components/ui/`. Mantine: Import aus `@mantine/core` |
| Molekül | Bausteine aus Bausteinen mit einer Aufgabe | `FormField` (Label, Input, Fehlermeldung), `SearchField` (Input mit Lupe), `QuantityStepper` (Minus, Zahl, Plus), `PriceSummary` (Zeilen und Summe), `BackLink` (Pfeil und Text), `Pager` (Zurück, Seite, Weiter), `PasswordStrengthBar` | `src/components/` |
| Organismus | ein ganzer Abschnitt des UI, den jede App hat, oder ein Portal | `TopNav`, `SideNav`, `BottomNav`, `ConfirmDialog`, `AppFooter` | `src/components/` |

Die Stufe ist eine Sprache, kein Ordner. Molekül und Organismus liegen nebeneinander in `src/components/`. Die Stufe steht im Kommentar über der Komponente und im Titel der Story.

Dieselben Stufen an einer echten App, der Workout App:

| Stufe | In der Workout App | Was es dort tut |
|---|---|---|
| Atom | `Button`, `Input`, `Label`, `Avatar`, `Badge`, `Progress` | kommen aus shadcn, unverändert |
| Molekül | `FormField` | Label, Input und Fehlermeldung für jedes Formular |
| Molekül | `SectionCard` | gerahmter Abschnitt mit Titel, einer Aktion daneben und freiem Inhalt |
| Molekül | `StatCard` | eine Card mit einer großen Zahl und einem Hinweis |
| Molekül | `AccentSwitcher` | Farbpunkte zur Wahl der Akzentfarbe, einer ist gewählt |
| Molekül | `PersonAvatar` | das runde Bild einer Person, ohne Bild ihre Initialen |
| Organismus | `TopNav` | der Kopf: Titel, AccentSwitcher, Login oder Avatar |
| Organismus | `SideNav` | die Navigation am Desktop |
| Organismus | `BottomNav` | die Navigation am Handy |
| Organismus | `ConfirmDialog` | die Rückfrage vor dem Löschen |
| Feature, baut ihr | `AddWorkoutCard`, `WorkoutList`, `ScheduleDialog`, `ProfileCard`, `LoginDialog` | alles, was Workouts, Termine und User kennt |

Man sieht daran das Verhältnis: viele Atome, einige Moleküle, vier Organismen. Und jeder Name in der letzten Zeile trägt ein Wort der Domäne.

## Was kein Baustein für das Storybook ist

Das baut ihr selbst, im Feature, aus Atomen und Molekülen:

| Was | Beispiel | Warum nicht im Storybook |
|---|---|---|
| ein Formular eurer Daten | `AddWorkoutForm`, `RegisterForm` | Felder, Regeln und Absenden gehören zu eurer Story |
| eine Liste eurer Daten | `WorkoutList`, `OrderTable` | was eine Zeile zeigt, ändert sich mit jeder Story |
| eine Zeile oder Karte eurer Daten | `WorkoutRow`, `RestaurantCard` | sie kennt die Felder eures Modells |
| der Inhalt eines Dialogs | das Formular im `ScheduleDialog` | es ist ein Formular eurer Daten. Den Rahmen des Dialogs liefert das Storybook |
| eine Seite | `WorkoutsPage` | sie gehört zu einer Route |

Dafür liefert das Storybook die Teile: `FormField` für das Formular, `Pager` für die Liste, `ConfirmDialog` für die Rückfrage vor dem Löschen, `FormDialog` als Rahmen um euer Formular.

## Die Paradebeispiele für Organismen

Navigation und alles, was sich über die Seite legt, ist schwer selbst zu bauen: Fokus, Tastatur, Schließen, Verhalten am Handy. Genau das erzeugt das Werkzeug, immer als Organismus:

| Organismus | Was es ist | Atom aus shadcn |
|---|---|---|
| `TopNav` | der Kopf jeder Seite | `Button`, `Avatar` |
| `SideNav` | die Navigation am Desktop, offen oder einklappbar | `Sidebar` |
| `BottomNav` | die Navigation am Handy, am unteren Rand | keines, nur `NavLink` |
| `ConfirmDialog` | Rückfrage vor einer Aktion, mit Cancel und Bestätigen | `AlertDialog` |
| `FormDialog` | Rahmen für ein Formular: Titel, Platz für den Inhalt, Schließen. Am Handy ein Drawer von unten, am Desktop ein Dialog | `Dialog`, `Drawer` |
| `SideSheet` | ein Panel von der Seitenkante, zum Beispiel für Filter | `Sheet` |
| `BottomSheet` | ein Panel von unten zum Hochziehen, für Auswahl oder Details am Handy | `Drawer` |

Alle sieben kennen eure App nicht. Titel, Einträge, Inhalt und Aktionen kommen über Props und `children` herein. Ihr füllt sie: In den `FormDialog` setzt ihr euer Formular, in die `SideNav` eure Routen.

## Wann Molekül, wann Organismus

Drei Fragen, in dieser Reihenfolge. Die erste, die mit Ja beantwortet wird, entscheidet.

| Frage | Ja heißt |
|---|---|
| Enthält der Baustein keinen anderen Baustein außer einem Icon? | Atom |
| Ist er ein ganzer Abschnitt, den man als Ganzes auf einen Screen setzt, oder ein Portal (Dialog, Sheet, Navigation)? | Organismus |
| Sonst | Molekül |

Faustregeln dazu:
- Navigationen und Portale sind immer Organismen.
- Ein Molekül darf Moleküle enthalten, höchstens eine Ebene tief. Ein Organismus enthält keinen Organismus.
- Kommt dieselbe Gruppe von Bausteinen zweimal vor, wird daraus ein Molekül.
- Die meisten Designs haben viele Moleküle und nur eine Handvoll Organismen. Erfindet keine, nur damit die Stufe voll ist.

## Namen: vorne wofür, hinten was

Der Name hat zwei Teile. Vorne steht, wofür der Baustein da ist, hinten, was er ist: `Form` + `Field`, `Top` + `Nav`, `Price` + `Summary`.

| Endung | bedeutet | Beispiel |
|---|---|---|
| `…Field` | ein beschriftetes Eingabe Element | `FormField`, `SearchField` |
| `…Row` | eine Zeile, legt Kinder nebeneinander | `FormRow` |
| `…Section` | ein benannter Abschnitt, gruppiert | `FormSection` |
| `…Bar` | ein Streifen zur Anzeige oder mit Werkzeugen | `PasswordStrengthBar` |
| `…Stepper` | ein Wert mit Plus und Minus | `QuantityStepper` |
| `…Card` | ein gerahmter Block im Seitenfluss | `PhotoCard` |
| `…Dialog` | ein modales Portal, mittig | `ConfirmDialog` |
| `…Sheet` | ein Portal von der Seitenkante | `FilterSheet` |
| `…Nav` | eine Navigation | `TopNav`, `SideNav`, `BottomNav` |
| `…Summary` | reine Anzeige verdichteter Werte | `PriceSummary` |
| `…Badge` | eine kleine Marke mit Status | `StatusBadge` |
| `…Link` | ein Verweis | `BackLink` |

Steht vorne ein Wort aus eurer Domäne (`Workout…`, `Order…`), ist es kein Baustein für das Storybook.

## Was ein guter Baustein ist

**Ein gutes Molekül**
- hat genau eine Aufgabe, die sich in einem Satz sagen lässt, ohne „und"
- weiß nichts über eure App
- bekommt alles über Props und meldet alles über Callbacks
- reicht die Props seines wichtigsten Atoms durch, damit man es wie das Atom verwenden kann
- hält höchstens State für die Anzeige, zum Beispiel offen oder zu

**Ein guter Organismus**
- ist ein Abschnitt, den man als Ganzes auf einen Screen setzt
- besteht nur aus Molekülen und Atomen, kein eigenes Markup, das ein Molekül sein könnte
- weiß nichts über eure App: Einträge der Navigation, Titel und Aktionen kommen über Props
- lädt nichts, speichert nichts und navigiert nicht selbst

**Für beide gilt**
- Varianten sind Props, keine zweite Komponente mit fast gleichem Code
- Farben, Abstände und Schrift kommen aus dem Theme, nie als fester Wert

## Der Kommentar über jedem Baustein

Direkt über jeder Komponente steht derselbe Kommentar, immer in dieser Reihenfolge und ohne freie Zusatzzeilen. Direkt heißt: zwischen Kommentar und `export function` steht nichts, auch nicht der Typ der Props. Nur dann zeigt Storybook ihn auf der Seite Docs. Er ist die Dokumentation des Bausteins: Wer ihn liest, weiß, was der Baustein ist und wie man ihn verwendet, ohne den Code zu lesen. Für das Werkzeug ist er zugleich der Bauplan: Es schreibt zuerst den Kommentar und baut dann genau das.

| Zeile | Was dort steht | Erlaubte Werte |
|---|---|---|
| 1 | was der Baustein ist und wofür, ein Satz | frei, höchstens eine Zeile |
| `Typ:` | die Stufe | `Atom`, `Molekül`, `Organismus`, bei Teilen in derselben Datei `interner Teil` |
| `State:` | wer den Wert hält | `Read-only` (zeigt nur an), `Uncontrolled` (hält ihn selbst oder der Browser), `Controlled` (der Aufrufer hält ihn), danach ein Halbsatz |
| `Befüllung:` | wie Inhalt hineinkommt | `Daten-Props`, `Slot-Props` (ein Element wird hineingereicht), `Callback-Props`, `children` |
| `Atome:` | welche Bausteine er verwendet | die Atome der Library und eigene Moleküle, beim Namen |
| `Zustände:` | was er zeigen kann | mit `·` getrennt, je Zustand später eine Story |
| `@example` | ein Aufruf, wie man ihn kopiert | eine bis drei Zeilen, mit Beispieldaten ohne Domäne |

Warum jede Zeile da ist:
- **`Typ`** zwingt zur Entscheidung nach den drei Fragen. Steht dort `Organismus`, aber der Baustein ist eine Zeile, stimmt etwas nicht.
- **`State`** verhindert, dass ein Baustein heimlich Daten der App hält. Die meisten Bausteine sind `Read-only`.
- **`Befüllung`** zeigt, ob der Baustein die App kennt. Steht dort ein Typ eurer Domäne, ist es ein Feature.
- **`Atome`** zeigt, ob die Importe nach unten gehen.
- **`Zustände`** ist die Liste der Stories. Fehlt eine Story zu einem Zustand, ist der Baustein nicht fertig.
- **`@example`** ist das, was ihr später in euer Feature kopiert.

Bei shadcn steht ganz oben in der Datei noch der Befehl, der die Atome holt: `// Install: npx shadcn@latest add input label`.

## Vorlagen: so sieht ein Baustein aus

Drei kleine Beispiele, je eines je Stufe, und danach ein Feature, an dem man die rote Linie sieht. Die Vorlagen sind Teil des Prompts: Das Werkzeug baut eure Bausteine in genau dieser Form.

### Atom: kommt aus der Library

Ein Atom schreibt niemand. Man holt es und verwendet es.

```text
npx shadcn@latest add button
```

```tsx
import {Button} from "@/components/ui/button";

<Button type="submit" variant="outline">Save</Button>
```

### Molekül: `FormField`

```tsx
// Install: npx shadcn@latest add input label
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";

type FormFieldProps = React.ComponentProps<"input"> & {
  id: string,
  label: string,
  error?: string,
}

/**
 * Ein beschriftetes Eingabefeld mit seiner Fehlermeldung direkt darunter.
 * Typ: Molekül
 * State: Uncontrolled, den Wert hält der Browser oder die Formular Bibliothek des Aufrufers
 * Befüllung: Daten-Props (id, label, error), jede weitere Prop geht an das Input
 * Atome: Input, Label
 * Zustände: leer · gefüllt · ungültig (rote Meldung unter dem Feld)
 * @example <FormField id="title" label="Title" error="At least 3 characters"/>
 */
export function FormField({id, label, error, ...inputProps}: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>

      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}/>

      {error && <p id={errorId} className="text-sm text-destructive">{error}</p>}
    </div>
  )
}
```

Woran man das gute Molekül erkennt:
- Eine Aufgabe: ein Feld mit Beschriftung und Meldung.
- Kein Wort aus eurer Domäne, weder im Namen noch in den Props.
- `...inputProps` reicht alles an das Atom durch. So lässt es sich mit jeder Formular Bibliothek verwenden.
- Die Farbe der Meldung kommt aus dem Theme (`text-destructive`), kein fester Wert.

### Organismus: `ConfirmDialog`

```tsx
// Install: npx shadcn@latest add alert-dialog
import type {ReactNode} from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type ConfirmDialogProps = {
  trigger: ReactNode,
  title: string,
  description: string,
  confirmLabel: string,
  onConfirm: () => void,
}

/**
 * Fragt nach, bevor etwas gelöscht wird. Cancel ist immer die sichere Wahl.
 * Typ: Organismus
 * State: Uncontrolled, offen oder zu hält der AlertDialog selbst
 * Befüllung: Slot-Prop (trigger), Daten-Props (title, description, confirmLabel), Callback-Prop (onConfirm)
 * Atome: AlertDialog
 * Zustände: zu · offen
 * @example
 * <ConfirmDialog trigger={<Button>Delete</Button>} title="Delete this entry?"
 *   description="You cannot undo it." confirmLabel="Delete" onConfirm={handleDelete}/>
 */
export function ConfirmDialog({trigger, title, description, confirmLabel, onConfirm}: ConfirmDialogProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>{confirmLabel}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

Woran man den guten Organismus erkennt:
- Ein Portal, also ein Organismus.
- Er weiß nicht, was gelöscht wird. Titel, Text und Beschriftung kommen von außen.
- Er löscht nichts. Er meldet nur `onConfirm`.

### Organismus der Shell: `BottomNav`

Die Shell ist der Rahmen um jede Seite: Kopf und Navigation. Sie sieht am Handy anders aus als am Desktop.

| | Handy, unter 768 px | Desktop, ab 768 px |
|---|---|---|
| Navigation | `BottomNav`: Leiste am unteren Rand, höchstens fünf Einträge, mit dem Daumen erreichbar | `SideNav`: Spalte links, immer offen oder einklappbar |
| Kopf | `TopNav`: Titel und Avatar | `TopNav`: dazu der Knopf, der die `SideNav` ein und ausklappt |
| Formular oder Auswahl in einem Overlay | Drawer von unten, auch Bottom Sheet genannt, zum Hochziehen | Dialog in der Mitte |
| Rückfrage vor dem Löschen | `ConfirmDialog`, Buttons untereinander | `ConfirmDialog`, Buttons nebeneinander |

In shadcn heißen die Atome dazu `Sidebar`, `Drawer`, `Dialog` und `AlertDialog`.

```tsx
import {NavLink} from "react-router";
import type {LucideIcon} from "lucide-react";

export type NavItem = {
  to: string,
  label: string,
  icon: LucideIcon,
}

type BottomNavProps = {
  links: NavItem[],
}

/**
 * Die Leiste am unteren Rand am Handy: die Hauptseiten, einen Daumen entfernt.
 * Typ: Organismus
 * State: Read-only, welche Seite aktiv ist, weiß der NavLink aus der URL
 * Befüllung: Daten-Props (links)
 * Atome: NavLink (react-router), Icons (lucide)
 * Zustände: aktiver Eintrag in der Akzentfarbe · andere Einträge
 * @example <BottomNav links={[{to: "/", label: "Home", icon: HouseIcon}]}/>
 */
export function BottomNav({links}: BottomNavProps) {
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 border-t bg-background md:hidden">
      <ul className="flex justify-around">
        {links.map(link =>
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({isActive}) =>
                `flex flex-col items-center gap-1 p-2 text-xs ${isActive ? "text-primary" : "text-muted-foreground"}`}>
              <link.icon className="size-5"/>
              {link.label}
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  )
}
```

Woran man den guten Organismus der Shell erkennt:
- Er kennt keinen Pfad und keine Seite. Die Einträge kommen als `links` herein, die Shell eurer App baut sie aus der Routentabelle.
- `md:hidden` blendet ihn ab 768 px aus. Die `SideNav` trägt das Gegenstück `hidden md:flex`.
- Der `NavLink` ist die eine Ausnahme von der Regel „kein Router im Baustein": Eine Navigation braucht Links. Pfade und Regeln, wer was sehen darf, bleiben trotzdem draußen.
- In Storybook braucht eine Story mit `NavLink` einen Router um sich herum, zum Beispiel einen `MemoryRouter` als Decorator.

### Die rote Linie: ein Feature

Das hier erzeugt das Werkzeug nicht. Das baut ihr.

```tsx
// features/workouts/AddWorkout.tsx
import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {Button} from "@/components/ui/button";         // aus dem Storybook
import {FormField} from "@/components/FormField";       // aus dem Storybook
import {useCreateWorkout} from "@/features/workouts/useWorkouts";

// ---------- ab hier kennt der Code eure App: das ist die rote Linie ----------

const workoutSchema = z.object({
  title: z.string().trim().min(3, "At least 3 characters are required"),
});

type WorkoutFormData = z.infer<typeof workoutSchema>;

export function AddWorkout() {
  const createWorkout = useCreateWorkout();
  const {register, formState, reset, handleSubmit} = useForm<WorkoutFormData>({
    resolver: zodResolver(workoutSchema),
  });

  async function handleValidSubmit(data: WorkoutFormData) {
    await createWorkout.mutateAsync(data.title);
    reset();
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(handleValidSubmit)}>
      <FormField id="title" label="Title" error={formState.errors.title?.message} {...register("title")}/>
      <Button type="submit" disabled={formState.isSubmitting}>Add</Button>
    </form>
  )
}
```

Was über der Linie steht, kommt aus dem Storybook. Was darunter steht, ist ein Feature, an vier Dingen zu erkennen:

| Merkmal | Im Beispiel |
|---|---|
| ein Wort eurer Domäne im Namen | `AddWorkout`, `workoutSchema` |
| die Regeln eurer Daten | Titel mit mindestens drei Zeichen |
| ein Aufruf zum Server | `useCreateWorkout()` |
| die Entscheidung, was nach dem Absenden geschieht | `reset()` |

Trifft eines davon zu, ist es ein Feature. Trifft keines zu, ist es ein Baustein.

Weitere Features aus einer Bestell App, damit man das Muster sieht: `RestaurantMenu`, `OrderTable`, `OwnerMenuTable`, `LoginCard`, `RegisterCard`, `CheckoutSections`. Jedes trägt ein Wort der Domäne im Namen und verwendet Bausteine wie `FormField`, `PhotoCard`, `PriceSummary`.

## Vorlage: die Einstellungen von Storybook

Drei Dateien im Ordner `.storybook` steuern, wie euer Storybook aussieht, dazu kommen drei kleine Helfer. Das Werkzeug schreibt sie nach diesem Muster. Ihr könnt sie auch von Hand übernehmen.

| Datei | Was sie steuert |
|---|---|
| `main.ts` | die Add-ons und die Reihenfolge der Gruppen in der Seitenleiste |
| `preview.tsx` | die Styles der App, die Seite Docs je Baustein, den Schalter hell und dunkel |
| `preview.css` | das Aussehen der Docs Seite: heller Code unter „Show code", der Hintergrund hinter jeder Story |

Die Vorlage gilt für Storybook 11 mit „Recommended", dem Paket für Themes und shadcn mit Tailwind (`src/index.css`, Variablen `--background` und `--foreground`). Für Mantine passt sie so nicht.

`.storybook/main.ts`

```ts
import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-themes"
  ],
  "framework": "@storybook/react-vite",
  // Schaltet die Liste „Get started" in der Seitenleiste und im Menü ab
  "features": {
    "sidebarOnboardingChecklist": false,
    "menuOnboardingChecklist": false
  },
  // Reihenfolge der Gruppen in der Seitenleiste
  "storySorts": [
    { "order": ["Design System", ["Colors", "Typography", "Spacing and Radius"], "Atoms", "Molecules", "Organisms"] }
  ]
});
```

`.storybook/preview.tsx`

```tsx
import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonThemes, { withThemeByClassName } from '@storybook/addon-themes';
// Die CSS Datei der App bringt Farben, Abstände und Schrift nach Storybook
import '../src/index.css';
import { toCopyableCall } from './copyable-call';
import { withDocsFrame } from './with-docs-frame';
import './preview.css';

const preview = definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  // Jeder Baustein bekommt von selbst eine Seite Docs
  tags: ['autodocs'],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    docs: {
      // Show code zeigt den Aufruf zum Kopieren, nicht den Code der Story
      source: { transform: toCopyableCall },
      // In der Tabelle der Props stehen die Pflicht Props oben
      controls: { sort: 'requiredFirst' },
    },
    // Zwei Größen für den Knopf Viewport: Handy und Desktop
    viewport: {
      options: {
        phone: { name: 'Handy 390', styles: { width: '390px', height: '844px' }, type: 'mobile' },
        desktop: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
      },
    },
  },
  decorators: [
    // Stories mit parameters.frame stehen auf der Seite Docs in einem eigenen Fenster
    withDocsFrame,
    // Der Schalter hell und dunkel oben in der Leiste, hell ist die Voreinstellung
    withThemeByClassName({ themes: { light: '', dark: 'dark' }, defaultTheme: 'light' }),
  ],
});

export default preview;
```

`.storybook/preview.css`

```css
/* Die Fläche hinter jeder Story auf der Seite Docs hat den Hintergrund der App, damit hell und dunkel dort stimmen */
.docs-story {
  background: var(--background);
  color: var(--foreground);
}

/* Die Zeilen unseres Kommentars (Typ, State, Befüllung ...) bleiben auf der Seite Docs untereinander */
.sbdocs-content > p {
  white-space: pre-line;
}

/*
 * Der Code unter „Show code" ist hell. Storybook zeigt ihn unter einem Bild immer dunkel,
 * parameters.docs.source.dark wirkt dort nicht, darum stehen die Farben hier: https://storybook.js.org/docs/api/doc-blocks/doc-block-source
 */
.sbdocs-preview div:has(> div .prismjs) {
  background: #fafafa !important;
}

.sbdocs-preview .prismjs,
.sbdocs-preview .prismjs .token {
  color: #27272a !important;
}

.sbdocs-preview .prismjs .token.keyword {
  color: #7c3aed !important;
}

.sbdocs-preview .prismjs :is(.token.tag, .token.class-name):not(.punctuation, .attr-name, .attr-value, .script) {
  color: #1d4ed8 !important;
}

.sbdocs-preview .prismjs .token.attr-name {
  color: #9a3412 !important;
}

.sbdocs-preview .prismjs :is(.token.string, .token.attr-value):not(.punctuation) {
  color: #166534 !important;
}
```

Der helle Code ist eine Verschönerung: Storybook zeigt den Code unter einem Bild von selbst dunkel und hat dafür keinen Schalter. Nach einem Update von Storybook kann diese Regel brechen.

Dazu kommen drei kleine Helfer im selben Ordner. Ohne sie bleibt die Seite Docs bei Bausteinen wie `BottomNav` oder `ConfirmDialog` leer, und „Show code" zeigt den Code der Story statt des Aufrufs.

| Datei | Was sie tut |
|---|---|
| `DocsFrame.tsx` | zeigt eine Story auf der Seite Docs in einem eigenen Fenster mit fester Breite |
| `with-docs-frame.tsx` | schaltet dieses Fenster für Stories mit `parameters.frame` ein |
| `copyable-call.ts` | macht aus dem Code der Story den Aufruf zum Kopieren |

Eine Story bekommt das Fenster so: `parameters: { frame: { width: 390, height: 640 } }`.

`.storybook/DocsFrame.tsx`

```tsx
import { useEffect, useRef } from 'react';

type DocsFrameProps = {
  storyId: string,
  theme: string,
  args: Record<string, unknown>,
  width?: number,
  height: number,
};

type StoryChannel = {
  emit: (event: string, payload: unknown) => void,
  once: (event: string, listener: () => void) => void,
};

const SIMPLE_TYPES = ['string', 'number', 'boolean'];

function getChannel(frame: HTMLIFrameElement | null): StoryChannel | undefined {
  return (frame?.contentWindow as (Window & { __STORYBOOK_ADDONS_CHANNEL__?: StoryChannel }) | null | undefined)?.__STORYBOOK_ADDONS_CHANNEL__;
}

function sendArgs(frame: HTMLIFrameElement | null, storyId: string, simpleArgs: string) {
  getChannel(frame)?.emit('updateStoryArgs', { storyId, updatedArgs: JSON.parse(simpleArgs) });
}

// Zeigt die Story in einem eigenen Fenster mit fester Breite: nur dort greifen md: und die Portale von Dialogen
export function DocsFrame({ storyId, theme, args, width, height }: DocsFrameProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const isReadyRef = useRef(false);
  // Nur einfache Werte gehen in das Fenster, Funktionen und Elemente hat die Story dort selbst
  const simpleArgs = JSON.stringify(Object.fromEntries(Object.entries(args).filter(([, value]) => SIMPLE_TYPES.includes(typeof value))));
  const simpleArgsRef = useRef(simpleArgs);

  // Stellt man in der Tabelle eine Prop um, geht der neue Wert in das Fenster
  useEffect(() => {
    simpleArgsRef.current = simpleArgs;
    if (isReadyRef.current) {
      sendArgs(frameRef.current, storyId, simpleArgs);
    }
  }, [storyId, simpleArgs]);

  function handleLoad() {
    isReadyRef.current = false;
    getChannel(frameRef.current)?.once('storyRendered', () => {
      isReadyRef.current = true;
      sendArgs(frameRef.current, storyId, simpleArgsRef.current);
    });
  }

  return (
    <iframe
      ref={frameRef}
      title={storyId}
      src={`iframe.html?id=${storyId}&viewMode=story&globals=theme:${theme}`}
      onLoad={handleLoad}
      style={{ display: 'block', width: width ?? '100%', maxWidth: '100%', height, margin: '0 auto', border: '1px solid var(--border)' }}/>
  );
}
```

`.storybook/with-docs-frame.tsx`

```tsx
import type { Decorator } from '@storybook/react-vite';
import { DocsFrame } from './DocsFrame';

// Wirkt nur auf der Seite Docs und nur bei Stories mit parameters.frame, zum Beispiel {width: 390, height: 640}
export const withDocsFrame: Decorator = (renderStory, context) => {
  const story = renderStory();
  const frame = context.parameters.frame as { width?: number, height: number } | undefined;

  if (!frame || context.viewMode !== 'docs') {
    return story;
  }
  return <DocsFrame storyId={context.id} theme={context.globals.theme || 'light'} args={context.args} {...frame}/>;
};
```

`.storybook/copyable-call.ts`

```ts
// Diese Schalter stehen in der Tabelle auf false, damit man sie umstellen kann, im Aufruf braucht man sie nicht
const OFF_SWITCHES = /\s+(?:disabled|isPending|isPreviousDisabled|isNextDisabled)=\{false\}/g;
const EMPTY_TEXTS = /\s+\w+=""/g;

function dedent(code: string, spaces: number) {
  return code.replace(new RegExp(`^ {${spaces}}`, 'gm'), '');
}

// Behält nur die Importe, deren Namen im Aufruf vorkommen
function keepUsedImports(imports: string, call: string) {
  return imports.replace(/^import \{ (.*) \} from (.*)\n?/gm, (_line, names: string, source: string) => {
    const used = names.split(', ').filter((name) => new RegExp(`\\b${name}\\b`).test(call));
    return used.length > 0 ? `import { ${used.join(', ')} } from ${source}\n` : '';
  });
}

/** Macht aus dem Code einer Story den Aufruf zum Kopieren: Importe und JSX, ohne die Hülle und die Helfer der Story */
export function toCopyableCall(code: string) {
  const start = code.search(/const \w+ = \(\) => /);
  if (start === -1) {
    return code;
  }

  const call = code.slice(start)
    .replace(/^const \w+ = \(\) => \(\n([\s\S]*?)\n\);\s*$/, (_match, jsx: string) => dedent(jsx, 2))
    .replace(/^const \w+ = \(\) => ([\s\S]*);\s*$/, '$1')
    .replaceAll('fn()', '() => {}')
    .replace(OFF_SWITCHES, '')
    .replace(EMPTY_TEXTS, '')
    // Ein Fragment um alle children ist in der Story nötig, im Aufruf nicht
    .replace(/>\n {2}<>\n([\s\S]*)\n {2}<\/>\n<\//, (_match, children: string) => `>\n${dedent(children, 2)}\n</`);

  const imports = keepUsedImports(code.slice(0, start), call).trim();
  return imports ? `${imports}\n\n${call}` : call;
}
```

## Der Prompt

```text
Du baust die UI Bausteine unseres Projekts für Storybook, nach unserem Design. Die Bausteine
folgen Atomic Design nach Brad Frost. Wir haben weder mit Atomic Design noch mit Storybook
Erfahrung. Du entscheidest darum selbst, prüfst dein Ergebnis selbst und besserst nach, bis es
passt. Frag uns nur, wenn dir etwas fehlt, das du nicht sinnvoll annehmen kannst.

Was unten steht, ist ein Rahmen, kein Gesetz. Wichtig ist das Ergebnis: Am Ende stehen im
Storybook die Bausteine, die wir für unsere Features brauchen, sauber getrennt und gut benannt.
Passt eine Regel nicht zu unserem Projekt, weich ab und sag in einem Satz warum.
Widerspricht der Rahmen unserem Design, gewinnt das Design.

Alle Namen mit Workout, Restaurant oder Order in diesem Text sind Beispiele aus anderen Apps.
Bau nichts davon nach. Unsere App steht nur im Block PROJEKT.

Lies zuerst das Projekt (package.json, src/, .storybook/ falls vorhanden) und halte dich an
das, was dort schon eingerichtet ist.

PROJEKT
- Stack: React, Vite, TypeScript.
- Library: shadcn mit Tailwind (Tailwind v4 ist schon eingerichtet, shadcn noch nicht: richte es ein).
- Unsere App: Taxfix ist ein Steuerassistent für Kleinunternehmer in Österreich: Er führt durch
  die Steuererklärung E 1 mit genau einer Beilage (E 1a oder E 1a-K), prüft die Eingaben und
  erstellt am Ende ein PDF.
- Design: Figma Link https://www.figma.com/design/S4mpiXzcF3Wz6ptpVgAbmg
  Seite "01 Design System" (Farben, Schrift, Abstände, Radien, 16 Komponenten) und Seite
  "02 Desktop Screens". Unser Figma Plan ist Starter: lies darum höchstens sechs Mal. Fällt
  das Lesen aus, nimm die Bilder in ../docs/design/mockups/ (Taxfix_Mockups.pdf und PNG) und
  den klickbaren Prototyp ../docs/design/prototype/taxfix_prototype.html.
  Gilt die Farb Palette "hell, Türkis": nimm nicht den Entwurf auf der Seite "Archiv".
- Look, falls kein Design: hell, ruhig, Türkis als Akzent.
- Unsere Domäne: Erklärung, Fragebogen, Einnahmen, Ausgaben, Beilage, Steuerjahr, PDF, Prüfen.
- Sprache der Kommentare: Deutsch. Namen im Code sind immer Englisch.
- Sprache der Texte im UI: Deutsch.
- Schon vorhanden, nicht anfassen: src/app, src/features, src/models, src/lib, src/mocks.
  Die Tokens stehen in src/index.css (@theme static, 22 Farben aus Figma, Alias @ = src).
  Die Seite src/tokens/Farben.stories.tsx zeigt die Farben: mach sie zur Seite Design System/Colors
  (Titel anpassen) und ergänze Typography und Spacing and Radius in derselben Art.
  Der Router ist react-router-dom (v7): nimm dieses Paket in den Stories, nicht react-router.

EINRICHTEN
- Storybook haben wir selbst installiert, mit Docs und dem Paket für Themes. Prüf das zuerst.
  Fehlt Storybook, Docs oder das Paket für Themes, halte an und nenn uns den Befehl. Installier
  es nicht selbst.
- Lösch die Beispiel Stories, die die Einrichtung mitbringt, und schalte die Liste „Get
  started" in der Seitenleiste ab.
- Docs: Jeder Baustein bekommt von selbst eine Seite „Docs". Dort stehen unser Kommentar, die
  erste Story mit der Tabelle der Props zum Umstellen und unter jeder Story „Show code". Prüf
  an einem Baustein, dass sich beim Umstellen einer Prop das Bild und der gezeigte Code ändern.
- Im hellen Theme ist auf der Seite Docs alles hell, auch der Code unter „Show code" und die
  Fläche hinter Dialogen. Storybook zeigt den Code dort von selbst dunkel: stell ihn in der
  Vorschau um und prüf es im Bild.
- Hell und dunkel: Richte den Schalter für das Theme oben in der Leiste ein. Hell ist die
  Voreinstellung. Beide Themes kommen aus den Tokens. Zeigt das Design nur eines, leite das
  andere daraus ab und sag es im Bericht.
- Keine weiteren Pakete für Storybook.
- Haben wir bei der Einrichtung die Tests gewählt, nutze sie für deine Prüfung. Sonst prüfst
  du über TypeScript, den Linter und die Bilder deiner Stories.
- Die Styles der App müssen in Storybook geladen sein (bei Tailwind: die CSS Datei der App in
  .storybook/preview importieren), der Alias @ muss gehen. Hat die App ein dunkles Theme, muss
  der Schalter es ein und ausschalten können, auch für Dialoge und Sheets.
- Das Theme der App kann noch das Standard Theme der Library sein. Dann trag zuerst die Tokens
  aus dem Design ein, sonst stimmen alle Bausteine nicht.
- Ganz oben in der Seitenleiste steht die Gruppe Design System mit drei Seiten: Colors,
  Typography, Spacing and Radius. Sie zeigen die Tokens der App als Bild, mit Name und Wert,
  gelesen aus den Variablen der App, nicht abgetippt.
- Darunter sind die Stories nach Stufe geordnet: Atoms, Molecules, Organisms. Sieh
  in der Doku deiner Storybook Version nach, wo die Sortierung steht, sie ist umgezogen.
- Fehlt im Projekt die Library oder Tailwind, richte ein, was der Block PROJEKT nennt.
- Am Ende läuft Storybook mit einem Befehl aus package.json, und du nennst ihn im Bericht.

DESIGN LESEN
- Figma Link: Du darfst nur wenige Male lesen, im kostenlosen Plan rund 20 Aufrufe im Monat.
  Lies gezielt und höchstens sechs Mal: einmal die Variablen, einmal je Seite mit Bausteinen,
  ein bis zwei Screens. Nie jeden Baustein einzeln. Merk dir, was du gelesen hast.
- Ordner mit Screenshots: Sieh dir jedes Bild an. Lies Farben, Abstände, Radien und Schrift
  aus den Bildern und aus Textdateien im selben Ordner.
- Darfst du den Bildschirm bedienen, kannst du Figma im Browser öffnen und selbst Screenshots
  machen, statt zu lesen.
- Kein Design: Bau die Bausteine der Pflichtliste im genannten Look.
- Sag im Bericht, welchen Weg du genommen hast und wie oft du in Figma gelesen hast.

PFLICHTLISTE: DAS MUSS AM ENDE IM STORYBOOK STEHEN, IN IRGENDEINER FORM
- Navigation: Kopf, Navigation am Desktop, Navigation am Handy.
- Über der Seite: Rückfrage vor einer Aktion, Rahmen für ein Formular, Panel von der Seite,
  Panel von unten.
- Eingabe: Formularfeld mit Label und Fehlermeldung, Suchfeld, Auswahl, Checkbox.
- Anzeige: Button, Chip oder Badge, Card, Avatar, Fortschritt, leerer Zustand, Ladezustand.
- Rückmeldung: Toast oder Meldung.
- Zeigt das Design einen davon nicht, bau ihn trotzdem, im Look der App. Zeigt es weitere
  Bausteine, die unsere App nicht kennen, bau sie dazu.
- Wie ein Baustein der Pflichtliste aussieht und sich verhält, bestimmt das Design. Zeigt es
  zum Beispiel am Handy einen Dialog statt eines Panels von unten, gilt der Dialog.

UMFANG: DIE EINE FRAGE
- Für jeden Baustein im Design: Kennt er unsere App? Die Probe: Lässt er sich so benennen,
  dass kein Wort aus unserer Domäne vorkommt?
- Kennt er die App nicht, baust du ihn: Atom, Molekül oder Organismus, mit Stories.
- Kennt er die App, baust du ihn NICHT. Das gilt immer für Formulare unserer Daten, Listen und
  Tabellen unserer Daten, ihre Zeilen und Karten.
  Diese Abschnitte bauen wir selbst. Du listest sie am Ende, mit den Bausteinen, aus denen
  wir sie zusammensetzen.
- Bei einem Dialog mit einem Formular unserer Daten trennst du: Den Rahmen baust du als
  FormDialog, den Inhalt bauen wir.
- Steckt in einem Abschnitt unserer App ein Teil, der die App nicht kennt, zieh ihn als Molekül
  heraus. Beispiel: Aus einer Liste mit Blättern wird das Molekül Pager, die Liste bleibt bei uns.
- Du baust keine Pages, keine Routen, keine Features, keine API Calls, keinen State der App.

STUFEN, in dieser Reihenfolge prüfen
- Atom: enthält keinen anderen Baustein außer einem Icon. Atome kommen aus der Library und
  werden nie von Hand geschrieben.
  shadcn: mit der CLI nach src/components/ui/ holen, diese Dateien danach nicht ändern.
  Mantine: direkt aus dem Paket importieren, keine eigene Hülle um ein Mantine Bauteil.
  Bekannte Atome: Button, Input, Label, Checkbox, Badge, Avatar, Separator, Spinner.
- Organismus: ein ganzer Abschnitt, den man als Ganzes auf einen Screen setzt, oder ein Portal.
  Navigationen, Dialoge und Sheets sind immer Organismen. Ein Organismus enthält keinen
  Organismus. Diese sieben baust du immer, sie stehen in der Pflichtliste: TopNav, SideNav,
  BottomNav, ConfirmDialog (Rückfrage mit Cancel und Bestätigen), FormDialog (Rahmen für ein
  Formular, am Handy ein Drawer von unten, am Desktop ein Dialog), SideSheet (Panel von der
  Seite), BottomSheet (Panel von unten zum Hochziehen). Sie kennen unsere App nicht: Titel,
  Einträge und Aktionen kommen als Props, der Inhalt als children.
- Molekül: alles andere. Es enthält andere Bausteine und hat genau eine Aufgabe. Ein Molekül
  darf Moleküle enthalten, höchstens eine Ebene tief. Bekannte Moleküle: FormField, SearchField,
  QuantityStepper, PriceSummary, BackLink, Pager.
- Die Stufe ist kein Ordner. Moleküle und Organismen liegen flach in src/components/.
- Importe gehen nur nach unten: Organismus auf Molekül und Atom, Molekül auf Atom.

NAMEN: VORNE WOFÜR, HINTEN WAS
- Der Name hat zwei Teile: Form + Field, Top + Nav, Price + Summary.
- Das Was kommt aus dieser Liste:
    Field    ein beschriftetes Eingabe Element
    Row      eine Zeile, legt Kinder nebeneinander
    Section  ein benannter Abschnitt
    Bar      ein Streifen zur Anzeige oder mit Werkzeugen
    Stepper  ein Wert mit Plus und Minus
    Card     ein gerahmter Block im Seitenfluss
    Dialog   ein modales Portal, mittig
    Sheet    ein Portal von der Seitenkante
    Nav      eine Navigation
    Summary  reine Anzeige verdichteter Werte
    Badge    eine kleine Marke mit Status
    Link     ein Verweis
- Passt keine Endung, schlag eine vor und begründe sie in einem Satz.
- Steht vorne ein Wort aus unserer Domäne, ist es kein Baustein für das Storybook.
- Heißt ein Baustein im Design anders, als diese Regel verlangt, nimm den Namen nach der Regel
  und nenne den alten Namen im Bericht.

VORLAGEN
- Über diesem Prompt stehen vier Vorlagen: das Atom Button, das Molekül FormField, die Organismen
  ConfirmDialog und BottomNav, dazu das Feature AddWorkout als Gegenbeispiel. Baue jeden Baustein in genau
  der Form der Vorlagen: bei shadcn in der ersten Zeile Install, dann der Typ der Props, dann der
  Kommentar mit Typ, State, Befüllung, Atome, Zustände, @example, direkt darunter die Komponente.
- Die Vorlagen sind mit shadcn (Radix) geschrieben. Verwendet unser Projekt eine andere Library
  oder eine andere Fassung, übernimm die Form, nicht die Aufrufe: sieh in der Doku nach, wie dort
  ein Auslöser, ein Icon oder ein Breakpoint heißt.
- Ein Feature erkennst du an einem dieser vier Merkmale: ein Wort unserer Domäne im Namen, die
  Regeln unserer Daten, ein Aufruf zum Server, die Entscheidung, was nach einer Aktion geschieht.
  Trifft eines zu, baust du es nicht.

REGELN FÜR JEDEN BAUSTEIN
- Eine Komponente je Datei, Dateiname gleich Komponente, Function Component, Named Export.
- Ein Typ <Name>Props über dem Kommentar, Destructuring in der Signatur. Kein any.
- Der Baustein zeigt nur an. Daten kommen über Props herein, Ereignisse gehen über Callbacks
  hinaus (onConfirm, onChange). Kein fetch, kein TanStack Query, kein Router, kein globaler State.
- Eigener State nur für die Anzeige, zum Beispiel offen oder zu.
- Bildet ein Atom den Kern eines Moleküls (FormField um ein Input), reicht das Molekül dessen
  Props durch. Bei Molekülen ohne solchen Kern entfällt das.
- Ein Organismus bekommt seine Inhalte über Props: Einträge der Navigation, Titel, Aktionen.
- Kommt dasselbe Markup ein zweites Mal vor, wird daraus ein Molekül. Nichts wird kopiert.
- Varianten sind Props (variant, size), keine zweite Komponente mit fast gleichem Code.
- Styling nur mit den Mitteln der Library. shadcn: Tailwind Klassen und die Farben des Themes,
  keine Hex Farben, keine frei gewählten Werte wie p-[13px], kein eigenes CSS.
  Mantine: Props und Theme von Mantine, kein Tailwind.
- Fehlt eine Farbe oder ein Abstand im Theme, ergänze das Theme aus den Tokens in Figma.
- Direkt über jeder Komponente steht ein Kommentar (JSDoc), immer in dieser Reihenfolge, ohne
  Zusatzzeilen. Zwischen Kommentar und Komponente steht nichts, sonst fehlt er auf der Seite
  Docs. Sorg dafür, dass jede Zeile des Kommentars dort eine eigene Zeile bleibt, und schreib
  kein HTML wie <input> in den Kommentar, es würde dort als echtes Feld erscheinen.
  Schreib zuerst den Kommentar, dann die Komponente, die genau das tut:
    Zeile 1: was der Baustein ist und wofür, ein Satz
    Typ: Atom | Molekül | Organismus | interner Teil
    State: Read-only | Uncontrolled | Controlled, danach ein Halbsatz, wer den Wert hält
    Befüllung: Daten-Props | Slot-Props | Callback-Props | children, mit den Namen der Props
    Atome: die verwendeten Atome und eigenen Moleküle, beim Namen
    Zustände: mit · getrennt, je Zustand eine Story
    @example ein Aufruf zum Kopieren, mit Beispieldaten ohne Wort unserer Domäne
- Stimmen Kommentar und Code nicht überein, ist der Baustein nicht fertig.
  In der ersten Zeile der Datei steht bei shadcn der Befehl, der die Atome holt:
    // Install: npx shadcn@latest add input label
- Jedes Eingabefeld hat ein Label. Buttons nur mit Icon bekommen ein aria-label.
- Neue Dependencies nur für Storybook, seine Tests und die Bauteile der Library.
- Bauteile der Library, die ein Portal öffnen (Dialog, Sheet, Drawer), brauchen keine eigene
  Story. Ihre Story ist der Organismus, der sie verwendet.
- Alles, was fertig aus der Library kommt, ist ein Atom, auch wenn es innen aus Teilen besteht
  (Card, Pagination). Bei einer Library, deren Bauteile man importiert statt kopiert (Mantine),
  liegen unter src/components/ui/ nur die Stories der Atome, und die Zeile Install entfällt.
- Bringt ein Bauteil der Library schon mit, was ein Molekül der Pflichtliste täte (ein Feld mit
  Label und Fehlermeldung), bau keine Hülle darum. Nimm das Bauteil und sag es im Bericht.
- Ein kleines eigenes Bauteil, das in keine Stufe passt (ein Logo, ein gefärbter Betrag), darfst
  du als Atom von Hand schreiben. Sag es im Bericht.
- Der FormDialog darf am Handy das BottomSheet verwenden. Das ist die eine Ausnahme von „ein
  Organismus enthält keinen Organismus".

SHELL: HANDY UND DESKTOP
- Bau die Shell so, wie das Design sie zeigt, in beiden Größen. Der Breakpoint ist md (768 px),
  Handy zuerst.
- Navigation: am Handy eine BottomNav am unteren Rand mit höchstens fünf Einträgen, am Desktop
  eine SideNav links, immer offen oder einklappbar. Beide bekommen dieselbe Liste links als Prop.
- Kopf: eine TopNav für beide Größen. Am Desktop trägt sie den Knopf zum Ein und Ausklappen.
- Overlay mit Inhalt (Formular, Auswahl): am Handy ein Drawer von unten, am Desktop ein Dialog
  in der Mitte. Zeigt das Design beides, bau einen Organismus, der je nach Breite das eine
  oder das andere rendert und den Inhalt als children bekommt.
- Navigationen dürfen die Link Komponente des Routers verwenden (NavLink). Pfade, Rollen und
  Regeln kommen als Props. Das ist die einzige Ausnahme von „kein Router im Baustein".
- Stories der Shell brauchen einen Router als Decorator und je eine Story für Handy und Desktop.

STORIES
- Je Komponente eine Datei <Name>.stories.tsx neben der Komponente, im Format, das das Projekt
  schon verwendet.
- Der Titel nennt die Stufe: Atoms/Button, Molecules/FormField, Organisms/TopNav.
- Die erste Story jedes Bausteins heißt Playground. Sie zeigt den Baustein im häufigsten
  Zustand. Die wichtigen Props lassen sich dort umstellen: Auswahl als Dropdown, true und
  false als Schalter, Text als Feld. Bei Atomen mit sehr vielen Props zeig nur die, die wir
  brauchen.
- Der Playground läuft über args, ohne eigenen State im render. Nur dann stimmt „Show code"
  mit dem überein, was in der Tabelle eingestellt ist. Der gezeigte Code importiert über @/ und
  enthält keine Helfer der Tests.
- Ein Dialog oder Panel zeigt im Playground den offenen Zustand. Keine Story, die nur einen
  geschlossenen Baustein und damit eine leere Fläche zeigt.
- Bausteine, die nur am Handy oder nur über der Seite sichtbar sind (BottomNav, Dialoge),
  brauchen auf der Seite Docs einen eigenen Rahmen in passender Breite, der dem Schalter für
  hell und dunkel folgt. Sonst bleibt die Seite dort leer.
- Danach je Zustand und je Variante aus dem Design eine Story, mit Beispieldaten aus dem
  Design.
- Keine echten Requests in einer Story.
- Ohne Design nimmst du neutrale Beispieldaten, die zu keiner App gehören. Nimm nicht die
  Texte aus den Vorlagen.
- Die Tests der Stories reichen nicht. Sieh dir jede Story auch im laufenden Storybook an, in
  hell und dunkel, auch die Seite Docs.

ABLAUF
1. Einrichten, falls nötig.
2. Lies das Design. Teile alle Bausteine in zwei Listen: „baue ich" (mit Name, Stufe,
   Bestandteilen) und „baut ihr selbst" (mit dem Grund). Arbeite danach weiter, ohne auf uns
   zu warten. Die Listen stehen am Ende im Bericht.
3. Atome holen, je Atom eine Story.
4. Moleküle bauen, dann Organismen, je mit Stories.
5. Prüfen: Lies deinen eigenen Code gegen die Liste unten. Starte Storybook, sieh dir deine
   Stories als Bild an und vergleiche sie mit dem Design. Dann nachbessern und wieder prüfen.
   Das ist eine Runde. Wiederhole, bis nichts Wesentliches mehr offen ist, höchstens fünf
   Runden. Bleibt etwas offen, sag genau was und warum.

SELBSTPRÜFUNG, nach jeder Runde
- Steht alles aus der Pflichtliste im Storybook?
- Kennt er unsere App? Dann gehört er nicht hierher: löschen und in die Liste „baut ihr selbst".
- Stimmt die Stufe nach den drei Fragen? Ein Satz Begründung je Zweifelsfall.
- Folgt der Name der Regel vorne wofür, hinten was?
- Hat der Baustein genau eine Aufgabe? Macht er zwei verschiedene Dinge, teilen.
- Gibt es zwei Bausteine, die sich nur in Details unterscheiden? Dann zu einem mit Variante machen.
- Steht in einem Organismus Markup, das ein Molekül sein könnte? Dann herausziehen.
- Gehen alle Importe nach unten?
- Steht irgendwo fetch, TanStack Query, Router, eine Hex Farbe oder ein frei gewählter Wert?
- Hat jeder Baustein seine Stories, und stimmt die Stufe im Titel mit der im Kommentar überein?
- Gibt es zu jedem Zustand aus der Zeile Zustände eine Story, und umgekehrt?
- Stimmt der Kommentar mit dem Code überein: State, Props, verwendete Atome?
- Laufen TypeScript, der Linter und die Tests von Storybook ohne Fehler?
- Sieht jede Story aus wie ihr Baustein im Design? Leg das Bild der Story neben das Design und
  vergleiche über Werte (Farbe, Abstand, Schrift), nicht über Pixel. Sieh dir die Bilder groß
  an, in einer Übersicht übersieht man Fehler.

BERICHT AM ENDE
- Wie man Storybook startet.
- Welchen Weg zum Design du genommen hast, und wie oft du in Figma gelesen hast.
- Tabelle „gebaut": alle Bausteine mit Stufe und Bestandteilen.
- Tabelle „baut ihr selbst": jeder Abschnitt unserer App aus dem Design, und aus welchen
  Bausteinen wir ihn zusammensetzen. Ohne Code.
- Wie viele Runden du gebraucht hast und was sich von Runde zu Runde geändert hat.
- Wo du vom Rahmen abgewichen bist und warum.
- Abweichungen vom Design, und was im Design gefehlt hat.
```

## Was ihr danach macht

- Storybook starten und jede Story ansehen.
- Die Tabelle „baut ihr selbst" ist euer Bauplan: Je Abschnitt steht dort, welche Bausteine ihr braucht. Den Abschnitt selbst schreibt ihr im Feature, mit dem Click Dummy als Vorlage.
- Ihr importiert einen Baustein aus `@/components/...` und kopiert den Aufruf aus der Story. Den Code des Bausteins kopiert ihr nie.
- Kommt in euren Features dasselbe Markup zweimal vor, macht ihr selbst ein Molekül daraus, nach denselben Regeln.

## Ordner oder Vokabular

Atomic Design ist hier eine Sprache, kein Ordnerbaum. Es gibt genau zwei Orte für Bausteine:

```text
src/components/ui/     die Atome der Library, unverändert
src/components/        alles Eigene, flach: Moleküle und Organismen nebeneinander
src/features/<name>/   was eure App kennt: das baut ihr
```

- Die Stufe steht im Kommentar (`Typ: Molekül`) und im Titel der Story (`Molecules/FormField`).
- So legt auch shadcn seine Ordner an.
- Ordner je Stufe (`atoms/`, `molecules/`, `organisms/`) gibt es in manchen Projekten. Der Preis: Bei jeder Komponente streitet man, in welchen Ordner sie gehört, und beim Umstufen ändern sich alle Importe.

Atomic Design: Brad Frost, https://atomicdesign.bradfrost.com
