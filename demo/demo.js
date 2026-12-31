/*
 * Nur für die Demo. Fängt alle Zugriffe auf die Firebase-Datenbank ab und hält
 * die Daten im geöffneten Tab. Der Code des Projekts bleibt unverändert.
 */
(() => {
  const SPEICHER = 'join-demo';
  const FARBEN = ['#FF7A00', '#9327FF', '#29ABE2', '#FC71FF', '#1FD7C1', '#6E52FF', '#FF4646', '#462F8A', '#00A86B', '#4682B4', '#A0522D', '#8B008B', '#228B22', '#D2691E', '#483D8B', '#008080', '#CD5C5C', '#B8860B'];

  function beispieldaten() {
    const inTagen = (n) => {
      const d = new Date();
      d.setDate(d.getDate() + n);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    };
    const contacts = {};
    ['Anna Berg', 'Ben Carstens', 'Clara Dietz', 'David Engel', 'Emma Fuchs', 'Jonas Keller', 'Mia Sommer', 'Noah Vogt'].forEach((name, i) => {
      const [firstname, lastname] = name.split(' ');
      contacts[`demo-kontakt-${i}`] = { firstname, lastname, email: `${firstname}.${lastname}@example.com`.toLowerCase(), phone: `022100000${10 + i}`, contactColor: FARBEN[i], initials: firstname[0] + lastname[0] };
    });
    const person = (...wer) => wer.map((i) => {
      const k = contacts[`demo-kontakt-${i}`];
      return { initials: k.initials, randomColor: k.contactColor, contactColor: k.contactColor };
    });
    const punkt = (title, completed = false) => ({ title, completed });
    const tasks = [
      { title: 'Plan the club summer party', description: 'Find a date and collect ideas from everyone.', due_date: inTagen(12), priority: 'Medium', assigned_to: person(0, 4), category: 'User Story', subtasks: [punkt('Suggest three dates'), punkt('Ask about the location')], state: 'open' },
      { title: 'Fix login on small phones', description: 'The button is cut off below 340 pixels.', due_date: inTagen(3), priority: 'Urgent', assigned_to: person(2), category: 'Technical Task', subtasks: [punkt('Reproduce the bug', true), punkt('Adjust the spacing'), punkt('Test on two phones')], state: 'in-progress' },
      { title: 'Write texts for the start page', description: 'Short, simple and without jargon.', due_date: inTagen(6), priority: 'Low', assigned_to: person(1, 6, 7), category: 'User Story', subtasks: '', state: 'await-feedback' },
      { title: 'Set up the contact list', description: 'Add everyone who works on the project.', due_date: inTagen(1), priority: 'Medium', assigned_to: person(3, 5), category: 'Technical Task', subtasks: [punkt('Collect addresses', true), punkt('Enter contacts', true)], state: 'done' },
    ];
    return {
      contacts,
      tasks: Object.fromEntries(tasks.map((t, i) => [`demo-aufgabe-${i}`, t])),
      randomColorsJson: { farben: FARBEN.slice(8) },
    };
  }

  const lesen = () => {
    const text = sessionStorage.getItem(SPEICHER);
    if (text) return JSON.parse(text);
    const neu = beispieldaten();
    sichern(neu);
    return neu;
  };
  const sichern = (daten) => sessionStorage.setItem(SPEICHER, JSON.stringify(daten));

  /** Rechnet eine Anfrage so aus, wie es die Schnittstelle von Firebase tut. */
  function antworten(adresse, { method = 'GET', body } = {}) {
    const weg = decodeURIComponent(adresse.pathname).replace(/\.json$/, '').split('/').filter(Boolean);
    const daten = lesen();
    const letzter = weg.pop();
    let ort = daten;
    for (const teil of weg) ort = ort[teil] ??= {};
    const wert = body ? JSON.parse(body) : null;
    if (method === 'GET') return ort[letzter] ?? null;
    let ergebnis = wert;
    if (method === 'PUT') ort[letzter] = wert;
    if (method === 'PATCH') ort[letzter] = { ...ort[letzter], ...wert };
    if (method === 'DELETE') delete ort[letzter];
    if (method === 'POST') {
      const name = `demo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      ort[letzter] = { ...ort[letzter], [name]: wert };
      ergebnis = { name };
    }
    sichern(daten);
    return ergebnis;
  }

  const echtesFetch = window.fetch.bind(window);
  window.fetch = async (ziel, optionen) => {
    const adresse = new URL(ziel instanceof Request ? ziel.url : ziel, location.href);
    if (!adresse.hostname.endsWith('firebasedatabase.app')) return echtesFetch(ziel, optionen);
    return new Response(JSON.stringify(antworten(adresse, optionen)), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };

  // Der Server lässt ".html" weg, die Navigation erkennt die aktive Seite aber daran.
  const seite = location.pathname.split('/').pop();
  if (seite && !seite.includes('.')) history.replaceState(null, '', `${seite}.html${location.search}${location.hash}`);

  // Beim ersten Öffnen gleich als Gast angemeldet, Abmelden und Registrieren gehen trotzdem.
  if (!sessionStorage.getItem('demo-gestartet')) {
    sessionStorage.setItem('demo-gestartet', 'true');
    sessionStorage.setItem('loggedIn', 'true');
    sessionStorage.setItem('linksSidebarBoolienKey', 'true');
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (sessionStorage.getItem('demo-hinweis-zu')) return;
    const hinweis = document.createElement('div');
    hinweis.className = 'demo-hinweis';
    hinweis.lang = 'de';
    hinweis.innerHTML = '<span>Demo<span class="demo-lang"> mit erfundenen Daten. Alles bleibt in diesem Tab.</span></span><button type="button">Zurücksetzen</button><button type="button" aria-label="Hinweis schließen">×</button>';
    const [zurueck, zu] = hinweis.querySelectorAll('button');
    zurueck.onclick = () => { sessionStorage.clear(); location.reload(); };
    zu.onclick = () => { sessionStorage.setItem('demo-hinweis-zu', 'true'); hinweis.remove(); };
    document.body.append(hinweis);
  });
})();
