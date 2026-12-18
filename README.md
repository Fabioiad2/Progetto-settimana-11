# Spoticode

Applicazione web ispirata a Spotify realizzata con **React**, **Redux Toolkit** e **RTK Query** per il progetto settimanale della settimana 11 (Epicode).

## Funzionalità implementate

- **Home**: sezioni musicali per genere (*Pop*, *Rock*, *Hip Hop*) caricate tramite RTK Query.
- **Ricerca**: barra di ricerca nella sidebar con navigazione su `/search/:name` e griglia dei risultati.
- **Pagina Artista**: dettaglio artista e lista dei brani più popolari su `/artist/:name`.
- **Preferiti**: aggiunta e rimozione dei brani tramite icona cuore sulle card (`likedSlice`) e pagina dedicata (`/preferiti`).
- **Player audio**: player fisso in basso con `<audio>` nativo e coda di riproduzione (`playerSlice`), controlli play/pausa, precedente/successivo, ripeti, slider di avanzamento e volume.
- **UI & Responsive**: sidebar fissa su desktop, menu Offcanvas su mobile, navbar superiore in stile glass, card con hover e pulsante play/pausa dinamico, e variabili CSS predisposte per tema chiaro/scuro (`data-bs-theme`).

## Stack tecnologico

- **React** + **Vite**
- **Redux Toolkit** & **RTK Query**
- **React Router**
- **React Bootstrap** & **Bootstrap 5**
- **React Icons**
- **Oxlint**

## Rotte principali

| Rotta | Pagina | Stato |
| --- | --- | --- |
| `/` | `Home` | Attiva |
| `/search/:name` | `SearchResults` | Attiva |
| `/preferiti` | `Favorites` | Attiva |
| `/artist/:name` | `Artist` | Attiva |
| `/album/:name` | `Album` | Placeholder |
| `*` | `NotFound` | Attiva |

## Struttura del progetto

```text
src/
├── components/
│   ├── Card.jsx
│   ├── FakeNavbar.jsx
│   ├── Layout.jsx
│   ├── Player.jsx
│   ├── RowCard.jsx
│   ├── Sidebar.jsx
│   └── SongSection.jsx
├── pages/
│   ├── Album.jsx
│   ├── Artist.jsx
│   ├── Favorites.jsx
│   ├── Home.jsx
│   ├── NotFound.jsx
│   ├── SearchNotFound.jsx
│   └── SearchResults.jsx
├── redux/
│   ├── darkModeSlice.js
│   ├── likedSlice.js
│   ├── playerSlice.js
│   ├── songapi.js
│   └── store.js
├── App.jsx
├── index.css
└── main.jsx
```

## Avvio in locale

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev

# Build di produzione
npm run build

# Controllo lint
npm run lint
```

## API

I dati dei brani, degli artisti e le anteprime audio (`preview`) provengono dal proxy Deezer:

```text
https://striveschool-api.herokuapp.com/api/deezer/
```
