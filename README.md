# Spoticode

Applicazione web ispirata a Spotify realizzata con **React**, **Redux Toolkit** e **RTK Query** per il progetto settimanale della settimana 11 (Epicode).

## Funzionalità implementate

- **Home**: sezioni musicali per genere (*Pop*, *Rock*, *Hip Hop*) caricate tramite RTK Query e riga *Ascoltati di recente*.
- **Ricerca**: barra di ricerca nella sidebar e nella barra mobile con navigazione su `/search?q=...`, griglia dei risultati e ordinamento (rilevanza, titolo A-Z, durata).
- **Pagina Artista**: dettaglio artista e lista dei brani più popolari su `/artista/:nome`.
- **Pagina Album**: dettaglio album su `/album/:id` con copertina, artista, anno, durata, «Riproduci album» e lista brani con preferiti.
- **Preferiti**: aggiunta e rimozione dei brani tramite icona cuore sulle card (`likedSlice`), badge nella sidebar e nella barra mobile, e pagina `/preferiti` con conteggio, durata totale, «Riproduci tutti» e «Svuota».
- **Persistenza**: preferiti e brani ascoltati di recente salvati in `localStorage` tramite `preloadedState` e `store.subscribe`.
- **Player audio**: player fisso in basso con `<audio>` nativo e coda di riproduzione (`playerSlice`), controlli play/pausa, precedente/successivo, shuffle, ripeti, slider di avanzamento e volume.
- **UI & Responsive**: sidebar fissa su desktop, barra superiore compatta e menu Offcanvas sotto i 936 px, card con hover e pulsante play/pausa dinamico, tema chiaro/scuro con `darkModeSlice` e applicazione immediata in `index.html` (`data-bs-theme`).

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
| `/search?q=...` | `SearchResults` | Attiva |
| `/preferiti` | `Favorites` | Attiva |
| `/artista/:nome` | `Artist` | Attiva |
| `/album/:id` | `Album` | Attiva |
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
│   ├── recentSlice.js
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
