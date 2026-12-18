import { useEffect, useState } from "react"
import { Badge, Button, Form, FormControl, InputGroup } from "react-bootstrap"
import { Link, useNavigate } from "react-router"
import { useDispatch, useSelector } from "react-redux"
import { FaSun, FaMoon, FaBars } from "react-icons/fa"
import { toggleDarkMode } from "../redux/darkModeSlice"
import "./FakeNavbar.css"

function FakeNavbar({ onMenuClick = () => {} }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const darkMode = useSelector((s) => s.darkMode)
  const likedCount = useSelector((s) => s.liked.length)
  const [query, setQuery] = useState("")

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", darkMode ? "dark" : "light")
    try {
      localStorage.setItem("darkMode", JSON.stringify(darkMode))
    } catch {
      // ignora errori di storage
    }
  }, [darkMode])

  const onSearch = (e) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  const btnVariant = darkMode ? "outline-light" : "outline-dark"

  return (
    <header className="app-topbar">
      <Button
        variant={btnVariant}
        className="theme-toggle tb-mobile-only"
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
      <div className="tb-mobile-bar tb-mobile-only">
        <nav className="tb-mobile-links">
          <Link to="/">Home</Link>
          <Link to="/preferiti">
            Preferiti <Badge bg="secondary" pill>{likedCount}</Badge>
          </Link>
          <Link to="/search">Ricerca</Link>
        </nav>
        <Form onSubmit={onSearch} className="tb-mobile-search">
          <InputGroup size="sm">
            <FormControl
              placeholder="Cerca..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button type="submit" variant={btnVariant}>GO</Button>
          </InputGroup>
        </Form>
      </div>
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
