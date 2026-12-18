import { Button } from "react-bootstrap"
import { FaSun, FaBars } from "react-icons/fa"
import "./FakeNavbar.css"

function FakeNavbar({ onMenuClick = () => {} }) {
  return (
    <header className="app-topbar">
      <Button
        variant="outline-light"
        className="theme-toggle d-md-none"
        aria-label="Apri menu"
        onClick={onMenuClick}
      >
        <FaBars />
      </Button>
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
