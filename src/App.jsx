import './App.css'
import { Route, Routes } from 'react-router'

import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import SearchResults from './pages/SearchResults.jsx'
import Favorites from './pages/Favorites.jsx'
import Album from './pages/Album.jsx'
import Artist from './pages/Artist.jsx'
import NotFound from './pages/NotFound.jsx'
import SearchNotFound from './pages/SearchNotFound.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search/:name" element={<SearchResults />} />
        <Route path="search/*" element={<SearchNotFound/>} />
        <Route path="preferiti" element={<Favorites />} />
        <Route path="album/:name" element={<Album />} />
        <Route path="artist/:name" element={<Artist />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App