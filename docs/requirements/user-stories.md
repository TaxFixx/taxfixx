# TAXFIX — User Stories & Akzeptanzkriterien


## US-01 — Steuerjahr und Erklärungsvariante auswählen

**Priorität:** Must Have

### User Story

Als Taxfix-Benutzer möchte ich ein Steuerjahr auswählen und verständliche Erklärungen zu den Unterschieden zwischen den Erklärungsvarianten erhalten, damit ich die passende Variante für meine Tätigkeit wählen und mit dem Ausfüllen beginnen kann.

### Akzeptanzkriterien

#### AC-01 — Erklärung für das gewählte Jahr erstellen

**Gegeben:** Ich bin angemeldet und habe für das gewählte, verfügbare Steuerjahr noch keine Erklärung.  
**Wenn:** Ich dieses Jahr und die Variante E 1a oder E 1a-K auswähle.  
**Dann:**

- Das System erstellt eine eigene Erklärung für das gewählte Jahr und wendet die Regeln dieses Jahres an.
- Vor der Auswahl stehen Erklärungen zu E 1a und E 1a-K zur Verfügung. Die Entscheidung trifft der Benutzer.
- Das Hauptformular E 1 wird automatisch hinzugefügt. Nur die gewählte Beilage ist aktiv.
- Der Fragebogen für die gewählte Variante wird geöffnet.
- Antworten und Berechnungen aus Erklärungen anderer Jahre werden nicht übernommen. Frühere Erklärungen bleiben getrennt gespeichert.
- Der Benutzer erhält einen Hinweis, dass sich die Regeln verschiedener Steuerjahre unterscheiden können.

#### AC-02 — Vorhandene Erklärung öffnen

**Gegeben:** Für das gewählte Steuerjahr habe ich bereits eine Erklärung.  
**Wenn:** Ich dieses Jahr auswähle.  
**Dann:** Die vorhandene Erklärung wird mit der gespeicherten Variante und den gespeicherten Daten geöffnet. Für dasselbe Jahr wird keine neue Erklärung erstellt.

#### AC-03 — Erklärungsvariante wechseln

**Gegeben:** Ich habe begonnen, eine Erklärung mit E 1a oder E 1a-K auszufüllen.  
**Wenn:** Ich zur anderen Variante wechsle.  
**Dann:**

- Nur die neue Beilage ist aktiv. Der Fragebogen wird entsprechend angepasst.
- Antworten und Ergebnisse, die ausschließlich zur bisherigen Variante gehören, werden gelöscht.
- Gemeinsame, unabhängige Angaben bleiben erhalten.
- Falls Berechnungen und Mapping bereits durchgeführt wurden, sind diese nicht mehr aktuell. Beide Bestätigungen werden zurückgesetzt und die bisher erstellten PDF-Dateien sind über die Anwendung nicht mehr verfügbar.
- Um die Erklärung in der neuen Variante vorzubereiten, muss ich die erforderlichen Fragen beantworten und erneut auf „Fragebogen abschließen“ klicken.

---

## US-02 — Erklärung mithilfe verständlicher Fragen ausfüllen

**Priorität:** Must Have

### User Story

Als Taxfix-Benutzer möchte ich verständliche Fragen zu meiner unternehmerischen Tätigkeit beantworten und Erklärungen zu unbekannten Begriffen erhalten, damit ich meine Steuererklärung auch ohne besondere Kenntnisse in Buchhaltung und Steuerrecht vorbereiten kann.

### Akzeptanzkriterien

#### AC-01 — Fragebogen bearbeiten

**Gegeben:** Ich habe das Steuerjahr und die Erklärungsvariante ausgewählt.  
**Wenn:** Ich mit dem Ausfüllen beginne.  
**Dann:**

- Das System zeigt Fragen, die in thematische Abschnitte unterteilt sind.
- Für verwendete steuerliche Fachbegriffe stehen Erklärungen zur Verfügung.
- Zu jeder Frage wird ein passendes Eingabefeld oder eine Auswahl von Antworten angezeigt.
- Ich muss weder selbst Kennzahlen auswählen noch meine Antworten manuell in die Felder der Steuerformulare übertragen.

#### AC-02 — Geldbeträge eingeben

**Gegeben:** Ich beantworte eine Frage, bei der ein Geldbetrag erforderlich ist.  
**Wenn:** Ich die Eingabe abschließe.  
**Dann:**

- Das Feld ist als Betrag in EUR gekennzeichnet.
- Das System prüft, ob die Eingabe eine Zahl ist. Bei einem ungültigen Wert erscheint eine Meldung am entsprechenden Feld.
- Werte mit mehr als zwei Nachkommastellen werden auf zwei Nachkommastellen gerundet. Der übernommene Wert wird angezeigt.
- Null und negative Werte sind nur in Feldern erlaubt, für die diese Werte zulässig sind.
- Ein leeres Feld wird nicht durch Null ersetzt. Wenn eine Frage übersprungen werden darf, bleibt sie gemäß US-04 unbeantwortet.
- Ein ungültiger Wert wird nicht als erfolgreich gespeicherte Antwort angezeigt.

---

## US-03 — Nur relevante Fragen anzeigen

**Priorität:** Must Have

### User Story

Als Taxfix-Benutzer möchte ich nur Fragen beantworten, die zu meiner Situation passen, damit ich keine Zeit mit unnötigen Abschnitten verliere.

### Akzeptanzkriterien

#### AC-01 — Abhängige Fragen

**Gegeben:** Meine Antwort auf eine Frage entscheidet darüber, ob weitere Fragen erforderlich sind.  
**Wenn:** Ich eine Antwort auswähle.  
**Dann:**

- Es werden die Fragen angezeigt, die zur gewählten Antwort passen.
- Nicht zutreffende Fragen werden ausgeblendet und sind für den Abschluss des Fragebogens nicht erforderlich.
- Ohne Antwort auf die übergeordnete Frage kann ich nicht zu den davon abhängigen Fragen wechseln. Das System zeigt an, welche Frage zuerst beantwortet werden muss.

#### AC-02 — Übergeordnete Antwort ändern

**Gegeben:** Ich habe eine übergeordnete Frage und die danach angezeigten zusätzlichen Fragen beantwortet.  
**Wenn:** Ich die übergeordnete Antwort so ändere, dass die zusätzlichen Fragen nicht mehr zu meiner Situation passen.  
**Dann:**

- Diese Fragen werden ausgeblendet. Ihre Antworten werden gelöscht und nicht mehr für die Prüfung, Berechnungen oder das Mapping verwendet.
- Unabhängige Antworten bleiben erhalten.
- Wenn ich später wieder die frühere übergeordnete Antwort auswähle, muss ich die gelöschten Angaben erneut eingeben.
- Falls die Erklärung bereits vorbereitet wurde, gilt die Regel zu nicht mehr aktuellen Ergebnissen aus US-08 AC-03.

---

## US-04 — Fragen überspringen und Antworten später ergänzen

**Priorität:** Must Have

### User Story

Als Taxfix-Benutzer möchte ich Fragen überspringen können, auf die ich noch keine Antwort habe, und später zu ihnen zurückkehren, damit ich während der Suche nach fehlenden Informationen weiterarbeiten kann.

### Akzeptanzkriterien

#### AC-01 — Frage überspringen

**Gegeben:** Ich kenne die Antwort auf eine Frage nicht, die keine weiteren Verzweigungen bestimmt.  
**Wenn:** Ich die Frage überspringe und fortfahre.  
**Dann:**

- Der Wechsel zur nächsten Frage ist erlaubt. Die übersprungene Frage bleibt unbeantwortet.
- Das Überspringen gilt nicht als Antwort „0“ oder „Nein“.
- Ich kann später zu dieser Frage zurückkehren.
- Wenn die Frage zutrifft und verpflichtend ist, verlangt das System beim Abschluss des Fragebogens eine Antwort.
- Eine unbeantwortete optionale Frage verhindert den Abschluss nicht allein deshalb.

Eine Frage, die weitere Verzweigungen bestimmt, darf nicht übersprungen werden, um zu abhängigen Fragen zu gelangen. Diese Einschränkung ist in US-03 AC-01 beschrieben.

#### AC-02 — Antwort während des Ausfüllens korrigieren

**Gegeben:** Ich habe bereits mehrere Fragen beantwortet, den Fragebogen aber noch nicht abgeschlossen.  
**Wenn:** Ich zu einer Frage zurückkehre und meine Antwort ändere.  
**Dann:**

- Der neue gültige Wert wird gemäß US-10 gespeichert.
- Wenn die Antwort bestimmt, welche weiteren Fragen verfügbar sind, werden diese gemäß US-03 aktualisiert.
- Unabhängige Antworten bleiben erhalten.
- Durch die normale Bearbeitung werden keine Steuerberechnungen und kein Mapping gestartet.

---

## US-05 — Eingegebene Informationen prüfen

**Priorität:** Must Have

### User Story

Als Taxfix-Benutzer möchte ich sehen, welche Angaben fehlen und welche Antworten einander widersprechen, damit ich Fehler korrigieren kann, bevor ich die fertige Erklärung erhalte.

### Akzeptanzkriterien

#### AC-01 — Fragebogen erfolgreich abschließen

**Gegeben:** Alle zutreffenden Pflichtfragen sind beantwortet, die eingegebenen Daten sind gültig und widersprechen einander nicht.  
**Wenn:** Ich auf „Fragebogen abschließen“ klicke.  
**Dann:**

- Das System speichert die aktuellen gültigen Antworten und führt eine abschließende Prüfung auf Vollständigkeit und Widersprüche durch.
- Nach erfolgreicher Prüfung werden zuerst die Berechnungen und danach das Mapping gestartet.
- Nach erfolgreichem Abschluss beider Schritte wird die Übersicht der Antworten und berechneten Werte gemäß US-08 geöffnet.
- Es wird nicht automatisch ein PDF erstellt.

Vor dem Klick auf „Fragebogen abschließen“ dürfen einzelne Felder geprüft und die angezeigten Fragen aktualisiert werden. Die abschließende Prüfung, die Steuerberechnungen und das Mapping werden jedoch nicht ausgeführt. Die abschließende Verarbeitung verwendet nur die aktuell erfolgreich gespeicherten Antworten. Fehler beim Speichern werden gemäß US-10 AC-02 behandelt.

#### AC-02 — Fehler beim Abschluss

**Gegeben:** Antworten auf zutreffende Pflichtfragen fehlen oder die Antworten enthalten ungültige Werte oder Widersprüche.  
**Wenn:** Ich auf „Fragebogen abschließen“ klicke.  
**Dann:**

- Das System zeigt eine Liste der gefundenen Fehler mit einer Erklärung zu jedem Fehler.
- Über die Liste kann ich direkt zu den betroffenen Fragen wechseln.
- Berechnungen und Mapping werden nicht gestartet. Die PDF-Erstellung ist nicht verfügbar.
- Bereits eingegebene Antworten bleiben erhalten.
- Nach der Korrektur muss ich erneut auf „Fragebogen abschließen“ klicken. Die abschließende Verarbeitung startet nach der Bearbeitung nicht automatisch.

---

## US-06 — Steuerliche Werte automatisch berechnen

**Priorität:** Must Have

### User Story

Als Taxfix-Benutzer möchte ich, dass die Anwendung die für meine Erklärung notwendigen Berechnungen anhand meiner Angaben durchführt, damit ich die Formeln nicht selbst verstehen und die Beträge nicht von Hand berechnen muss.

### Akzeptanzkriterien

#### AC-01 — Erfolgreiche Berechnung

**Gegeben:** Nach dem Klick auf „Fragebogen abschließen“ haben meine Antworten die abschließende Prüfung erfolgreich bestanden.  
**Wenn:** Das System die Berechnungen durchführt.  
**Dann:**

- Es werden die aktuellen Antworten der betreffenden Erklärung und die Regeln des gewählten Jahres und der gewählten Variante verwendet.
- Gelöschte und nicht zutreffende Antworten werden nicht berücksichtigt.
- Die Ergebnisse werden nach den jeweils geltenden Berechnungsregeln gerundet.
- Erfolgreich berechnete Werte werden an das Mapping übergeben und anschließend in der Übersicht angezeigt.
- Berechnete Werte können nicht manuell bearbeitet werden. Um ein Ergebnis zu ändern, muss ich die ursprünglichen Antworten korrigieren und den Fragebogen erneut abschließen.

---

## US-07 — Offizielle Formulare automatisch ausfüllen

**Priorität:** Must Have

### User Story

Als Taxfix-Benutzer möchte ich offizielle Steuerformulare erhalten, die anhand meiner Antworten ausgefüllt wurden, damit ich die passenden Felder nicht selbst suchen und meine Angaben nicht manuell übertragen muss.

### Akzeptanzkriterien

#### AC-01 — Formulardaten vorbereiten

**Gegeben:** Der Fragebogen wurde abgeschlossen, die Antworten wurden geprüft und die erforderlichen Berechnungen wurden erfolgreich durchgeführt.  
**Wenn:** Das System das Mapping durchführt.  
**Dann:**

- Die ursprünglichen Angaben und die berechneten Werte werden den entsprechenden Feldern von E 1 und der aktiven Beilage zugeordnet.
- Die dafür vorgesehenen Werte aus E 1a oder E 1a-K werden in die entsprechenden Kennzahlen des Hauptformulars E 1 übertragen.
- Die nicht aktive Beilage wird weder ausgefüllt noch in die Dokumente aufgenommen.
- Für Pflichtfelder werden die erforderlichen Werte vorbereitet. Fehlende Antworten werden nicht ohne entsprechende Erlaubnis für das jeweilige Feld durch Null ersetzt.
- Die Vorbereitung der Formulardaten erstellt selbst kein PDF und öffnet auch keine PDF-Vorschau.

#### AC-02 — Ergebnis des Mappings prüfen

**Gegeben:** Das System hat die Formulardaten vorbereitet.  
**Wenn:** Das Ergebnis des Mappings geprüft wird.  
**Dann:**

- Pflichtangaben und die Übereinstimmung mit der gewählten Erklärungsvariante werden geprüft.
- Bei erfolgreicher Prüfung gelten die Daten als vorbereitet und stehen in der Übersicht der Antworten und Werte zur Verfügung.
- Wenn ein Pflichtwert fehlt oder das Ergebnis widersprüchlich ist, gilt die Erklärung nicht als fertig und die PDF-Erstellung wird gesperrt.
- Das System erklärt, welche ursprünglichen Angaben korrigiert werden müssen. Nach der Korrektur muss der Fragebogen erneut abgeschlossen werden.

---

## US-08 — Erklärungsdaten ansehen und korrigieren

**Priorität:** Must Have

### User Story

Als Taxfix-Benutzer möchte ich meine Antworten und berechneten Beträge überprüfen und bei Bedarf Fehler korrigieren, damit ich vor der Erstellung der fertigen Dokumente sicher sein kann, dass die Angaben richtig sind.

### Akzeptanzkriterien

#### AC-01 — Datenübersicht

**Gegeben:** Die abschließende Prüfung, die Berechnungen und das Mapping wurden erfolgreich abgeschlossen.  
**Wenn:** Ich die Übersicht der Erklärung öffne.  
**Dann:**

- Ich sehe das gewählte Jahr, die Erklärungsvariante, meine zutreffenden Antworten und die berechneten Werte mit ihren Bezeichnungen.
- Dies ist eine Datenübersicht in der Benutzeroberfläche. Die offiziellen Formulare als PDF werden in diesem Schritt noch nicht erstellt.
- Über „Angaben bearbeiten“ kann ich zu meinen ursprünglichen Antworten wechseln.
- Berechnete Beträge können nicht direkt in der Übersicht geändert werden.

#### AC-02 — Prüfung der Daten bestätigen

**Gegeben:** Ich sehe die aktuelle Übersicht und habe die erste Bestätigung noch nicht gegeben.  
**Wenn:** Ich das Kontrollkästchen „Ich habe meine Antworten und die berechneten Werte überprüft und bestätige, dass die Angaben richtig und vollständig sind.“ aktiviere.  
**Dann:**

- Die Bestätigung gilt für die aktuellen Daten der Erklärung.
- Ich kann mit der Auswahl des Exportformats und der PDF-Erstellung gemäß US-09 fortfahren.
- Solange das Kontrollkästchen nicht aktiviert ist oder wenn ich es wieder deaktiviere, ist die Schaltfläche „PDF erstellen“ nicht verfügbar.
- Damit wird noch nicht bestätigt, dass ich das erstellte PDF geprüft habe. Diese Bestätigung erfolgt separat nach der Ansicht des PDFs.

#### AC-03 — Vorbereitete Erklärung ändern

**Gegeben:** Die Berechnungen und das Mapping wurden bereits durchgeführt. Möglicherweise wurde auch ein PDF erstellt.  
**Wenn:** Ich eine Antwort ändere und speichere oder die Erklärungsvariante wechsle.  
**Dann:**

- Die geänderten Antworten werden unter Berücksichtigung der Regeln für abhängige Fragen gespeichert.
- Die bisherigen Berechnungen und das Mapping sind nicht mehr aktuell.
- Beide Bestätigungen werden zurückgesetzt.
- Das alte PDF wird aus den verfügbaren Dokumenten der Anwendung entfernt. Es kann über die Anwendung weder angesehen noch heruntergeladen werden.
- Die Erstellung eines neuen PDFs bleibt gesperrt, bis ich erneut auf „Fragebogen abschließen“ geklickt habe und die Prüfung, Berechnungen und das Mapping erfolgreich durchgeführt wurden.
- Danach erhalte ich eine aktualisierte Übersicht und muss die Prüfung der Daten vor der Erstellung eines neuen PDFs erneut bestätigen.

Das erneute Speichern desselben Wertes gilt für sich allein nicht als Änderung einer Antwort. Die Einschränkung für das alte PDF betrifft nur die Anwendung: Eine bereits heruntergeladene Datei bleibt beim Benutzer.

---

## US-09 — Steuererklärung als PDF erhalten

**Priorität:** Must Have

### User Story

Als Taxfix-Benutzer möchte ich meine fertige Steuererklärung als eine gemeinsame PDF-Datei oder als getrennte Dateien herunterladen, damit ich die Dokumente speichern und später für die Einreichung verwenden kann.

### Akzeptanzkriterien

#### AC-01 — PDF auf Anfrage erstellen

**Gegeben:** Die Erklärung wurde erfolgreich vorbereitet, ihre Ergebnisse sind aktuell und ich habe die Prüfung der Datenübersicht bestätigt.  
**Wenn:** Ich das Exportformat auswähle und auf „PDF erstellen“ klicke.  
**Dann:**

- Beim gemeinsamen Export wird ein PDF mit E 1 und der aktiven Beilage erstellt.
- Beim getrennten Export werden zwei PDFs erstellt: E 1 in einer Datei und die aktive Beilage in der anderen.
- Die nicht aktive Beilage wird nicht aufgenommen. Die Dokumente entsprechen dem gewählten Jahr und den aktuellen Erklärungsdaten.
- Nach erfolgreicher Erstellung ist eine Vorschau der Datei beziehungsweise beider Dateien verfügbar.
- Die zweite Bestätigung ist zunächst nicht aktiviert. Das Herunterladen ist noch nicht möglich.

#### AC-02 — PDF-Prüfung bestätigen und Dateien herunterladen

**Gegeben:** Das PDF wurde erfolgreich erstellt und kann angesehen werden.  
**Wenn:** Ich nach der Ansicht das Kontrollkästchen „Ich habe die erstellten Dokumente angesehen und die Richtigkeit der enthaltenen Angaben überprüft.“ aktiviere.  
**Dann:**

- Ich kann das aktuelle PDF beziehungsweise beide Dateien herunterladen.
- Beim getrennten Export gilt die Bestätigung für E 1 und die aktive Beilage. Beide Dateien können angesehen werden.
- Heruntergeladen werden genau die Dokumente, die in der Vorschau verfügbar sind.
- Die erste Bestätigung ersetzt die zweite nicht. Ohne die zweite Bestätigung oder nach ihrer Deaktivierung ist das Herunterladen über die Anwendung nicht möglich.
- Für jedes neu erstellte PDF-Dokumentenpaket ist die zweite Bestätigung erneut erforderlich. Das erneute Herunterladen desselben aktuellen Pakets setzt sie nicht zurück.

Mit dem Kontrollkästchen erklärt der Benutzer, dass er die Dokumente geprüft hat. Das System muss weder die Lesezeit messen noch verfolgen, ob jede Seite angesehen wurde.

#### AC-03 — Einschränkungen bei der PDF-Erstellung

**Gegeben:** Der Fragebogen ist nicht abgeschlossen, die Verarbeitung war nicht erfolgreich, die Ergebnisse sind nicht mehr aktuell oder die erste Bestätigung fehlt.  
**Wenn:** Ich ein PDF erstellen möchte.  
**Dann:** Die Schaltfläche „PDF erstellen“ ist nicht verfügbar und das System zeigt an, welche Schritte noch notwendig sind. Bis diese Bedingungen erfüllt sind, wird kein PDF erstellt.

#### AC-04 — Technischer Fehler bei der Erstellung

**Gegeben:** Alle Bedingungen für die PDF-Erstellung sind erfüllt.  
**Wenn:** Bei der Erstellung ein technischer Fehler auftritt.  
**Dann:**

- Das System zeigt eine Fehlermeldung und ermöglicht einen erneuten Versuch.
- Antworten, Berechnungen, Mapping und die erste Bestätigung bleiben erhalten, sofern die Daten nicht geändert wurden.
- Ein fehlerhaft oder nur teilweise erstelltes Dokumentenpaket wird nicht als fertiges Ergebnis zum Herunterladen angeboten.
- Solange die Ergebnisse aktuell sind, kann die Erstellung ohne erneutes Ausfüllen des Fragebogens und ohne erneute Berechnungen wiederholt werden.
- Nach erfolgreicher Erstellung muss die Prüfung des neuen PDFs vor dem Herunterladen separat bestätigt werden.

---

## US-10 — Erklärung speichern und später fortsetzen

**Priorität:** Must Have

### User Story

Als Taxfix-Benutzer möchte ich das Ausfüllen meiner Steuererklärung unterbrechen und später an derselben Stelle fortsetzen können, damit meine eingegebenen Daten nicht verloren gehen und ich nicht von vorne beginnen muss.

### Akzeptanzkriterien

#### AC-01 — Automatisch und manuell speichern

**Gegeben:** Ich fülle den Fragebogen aus.  
**Wenn:** Ich eine gültige Antwort eingegeben habe und das Text- oder Zahlenfeld verlasse oder eine Antwortoption auswähle.  
**Dann:**

- Das System speichert die Antwort und die Stelle zum Fortsetzen automatisch. Ich muss dafür nicht zur nächsten Frage wechseln.
- Zusätzlich steht die Schaltfläche „Speichern“ zur Verfügung, um die aktuellen gültigen Antworten und die Stelle zum Fortsetzen manuell zu speichern.
- Die Meldung „Gespeichert“ erscheint erst nach erfolgreichem Speichern.
- Durch das Speichern allein werden weder Steuerberechnungen noch das Mapping gestartet.

#### AC-02 — Fehler beim Speichern

**Gegeben:** Ich habe eine Antwort eingegeben und die Anwendung ist noch geöffnet.  
**Wenn:** Das automatische oder manuelle Speichern fehlschlägt.  
**Dann:**

- Der eingegebene Wert bleibt auf dem Bildschirm, wird aber nicht als gespeichert gekennzeichnet.
- Das System meldet den Fehler und ermöglicht einen erneuten Speicherversuch über „Speichern“.
- Bereits erfolgreich gespeicherte Antworten werden nicht gelöscht.

#### AC-03 — Unvollständigen Fragebogen fortsetzen

**Gegeben:** Ich habe den Fragebogen teilweise ausgefüllt. Meine Antworten und die letzte Bearbeitungsstelle wurden erfolgreich gespeichert.  
**Wenn:** Ich die Anwendung schließe, mich später erneut anmelde und diese Erklärung öffne.  
**Dann:**

- Die gespeicherten Antworten, das gewählte Jahr und die Erklärungsvariante werden wiederhergestellt.
- Der Fragebogen wird an der gespeicherten Stelle geöffnet. Ich kann fortfahren oder zu früheren Fragen zurückkehren.
- Steuerberechnungen und Mapping werden erst nach „Fragebogen abschließen“ gestartet.

Die Wiederherstellung ist nur für erfolgreich gespeicherte Daten garantiert. Eine Fehlermeldung beim Speichern bedeutet nicht, dass die Antwort nach dem Schließen der Anwendung wiederhergestellt werden kann.

#### AC-04 — Zu einer vorbereiteten Erklärung zurückkehren

**Gegeben:** Die Erklärung wurde erfolgreich vorbereitet und gespeichert. Ihre Daten wurden nicht geändert und die Ergebnisse sind aktuell.  
**Wenn:** Ich sie später wieder öffne.  
**Dann:**

- Der gespeicherte Zustand wird wiederhergestellt. Die Datenübersicht ist verfügbar, ohne dass ich den Fragebogen erneut durchlaufen muss.
- Falls noch kein PDF erstellt wurde, kann ich die Erstellung nach der ersten Bestätigung anfordern.
- Falls bereits ein aktuelles PDF erstellt wurde, kann ich seine Vorschau öffnen. Zum Herunterladen ist die zweite Bestätigung für dieses Dokumentenpaket erforderlich.
- Eine zuvor zurückgesetzte oder noch nicht gegebene Bestätigung wird beim Öffnen der Erklärung nicht automatisch aktiviert.

---

## Allgemeine Regel — Technischer Fehler bei der Vorbereitung der Erklärung

Diese Regel gilt für die abschließende Prüfung, die Berechnungen und das Mapping in US-05 bis US-07.

Wenn die Vorbereitung der Erklärung durch einen technischen Fehler unterbrochen wird, führt das System folgende Schritte aus:

- Gespeicherte Antworten werden nicht gelöscht. Das System informiert darüber, dass die Vorbereitung nicht abgeschlossen wurde.
- Teilergebnisse werden nicht als fertige Erklärung angezeigt. Die PDF-Erstellung bleibt gesperrt.
- Die Vorbereitung kann über „Fragebogen abschließen“ wiederholt werden, ohne die gespeicherten Antworten erneut einzugeben.

Fehler beim Speichern und bei der PDF-Erstellung werden getrennt in US-10 AC-02 beziehungsweise US-09 AC-04 beschrieben.


