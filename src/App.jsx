import './App.css'
import { Route, Routes } from 'react-router'

import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import SearchResults from './pages/SearchResults.jsx'
import Favorites from './pages/Favorites.jsx'
import Album from './pages/Album.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="preferiti" element={<Favorites />} />
        <Route path="album" element={<Album />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App