import { Button } from "react-bootstrap"
import { FaSun } from "react-icons/fa"

function FakeNavbar() {
  return (
    <header className="app-topbar">
      <nav className="tb-links">
        <a href="#">Trending</a>
        <a href="#">Podcast</a>
        <a href="#">Moods and Genres</a>
        <a href="#">New Releases</a>
        <a href="#">Discover</a>
      </nav>
      {/* Predisposto per il toggle dark mode: basta impostare data-bs-theme="light|dark" su <html> */}
      <Button variant="outline-light" className="theme-toggle" aria-label="Cambia tema">
        <FaSun />
      </Button>
    </header>
  )
}

export default FakeNavbar
