# Join

Aufgabenboard im Kanban-Stil. Aufgaben anlegen, Personen zuweisen, per Ziehen verschieben und Kontakte verwalten. Ein Teamprojekt von vier Personen, Februar bis April 2025.

Dies ist meine Kopie des gemeinsamen Projekts. Das Original liegt unter [JoergBechtold/Join](https://github.com/JoergBechtold/Join).

## Mein Teil

Von mir stammen 59 der 700 Commits. Gearbeitet habe ich vor allem an:

- **Kontakte:** anlegen, bearbeiten, löschen, Eingaben prüfen, in Firebase speichern, Ansicht am Handy
- **Übersicht:** die Seite mit den Zahlen zu allen Aufgaben
- **Navigation:** Kopfzeile, Seitenleiste und die rechtlichen Seiten
- **Board:** Korrekturen beim Bearbeiten und Zuweisen von Aufgaben

Nachsehen lässt sich das im Verlauf:

```bash
git log --author="Houcine" --stat
```

## Aufbau

| Ort | Aufgabe |
| --- | --- |
| `contacts.html`, `scripts/contact-*.js` | Kontakte |
| `summary.html`, `scripts/summary.js` | Übersicht |
| `index.html`, `scripts/board*.js` | Board mit Ziehen und Ablegen |
| `add_task.html`, `scripts/add-task*.js` | Neue Aufgabe |
| `scripts/firebase.js` | Speichern und Laden |

Technik: HTML, CSS, JavaScript ohne Framework, Firebase.
