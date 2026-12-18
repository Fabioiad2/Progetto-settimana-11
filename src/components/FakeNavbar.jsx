import { useEffect } from "react"
import { Button } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { FaSun, FaMoon, FaBars } from "react-icons/fa"
import { toggleDarkMode } from "../redux/darkModeSlice"
import "./FakeNavbar.css"

function FakeNavbar({ onMenuClick = () => {} }) {
  const dispatch = useDispatch()
  const darkMode = useSelector((s) => s.darkMode)

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", darkMode ? "dark" : "light")
    try {
      localStorage.setItem("darkMode", JSON.stringify(darkMode))
    } catch {
      // ignora errori di storage
    }
  }, [darkMode])

  const btnVariant = darkMode ? "outline-light" : "outline-dark"

  return (
    <header className="app-topbar">
      <Button
        variant={btnVariant}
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
      <Button
        variant={btnVariant}
        className="theme-toggle"
        aria-label={darkMode ? "Passa al tema chiaro" : "Passa al tema scuro"}
        onClick={() => dispatch(toggleDarkMode())}
      >
        {darkMode ? <FaSun /> : <FaMoon />}
      </Button>
    </header>
  )
}

export default FakeNavbar
