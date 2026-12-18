import { useState } from "react"
import { Badge, Button, Form, FormControl, InputGroup, Offcanvas } from "react-bootstrap"
import { Link, useNavigate } from "react-router"
import { useSelector } from "react-redux"
import { FaHeadphones, FaHome, FaHeart } from "react-icons/fa"
import "./Sidebar.css"

function Sidebar({ show = false, onHide = () => {} }) {
  const navigate = useNavigate()
  const darkMode = useSelector((s) => s.darkMode)
  const likedCount = useSelector((s) => s.liked.length)
  const [searchParams, setSearchParams] = useState('')
  const onSubmit = (e)=>{
    e.preventDefault()
    const q = searchParams.trim()
    if (!q) return
    navigate(`/search?q=${encodeURIComponent(q)}`)
    onHide()
  }
  const content = <>
    <Link to="/" className="sb-logo" onClick={onHide}><FaHeadphones size={30} /> Spoticode</Link>
    <Link to="/" className="sb-link" onClick={onHide}><FaHome size={20} /> Home</Link>
    <Link to={'preferiti'} className="sb-link" onClick={onHide}>
      <FaHeart size={20} /> Preferiti
      <Badge bg="secondary" pill className="ms-auto">{likedCount}</Badge>
    </Link>
    <Form onSubmit={onSubmit} className="sb-search">
      <InputGroup size="sm">
        <FormControl placeholder="Cerca (min. 3 caratteri)" onChange={(e)=>setSearchParams(e.target.value)}/>
        <Button type="submit" variant="outline-secondary">GO</Button>
      </InputGroup>
    </Form>
    <div className="sb-bottom">
      <Button variant={darkMode ? "light" : "dark"}>Sign Up</Button>
      <Button variant={darkMode ? "outline-light" : "outline-dark"}>Login</Button>
      <div className="sb-legal"><a href="#">Cookie Policy</a> | <a href="#">Privacy</a></div>
    </div>
  </>
  return <>
    <aside className="app-sidebar">{content}</aside>
    <Offcanvas show={show} onHide={onHide} className="sb-offcanvas sb-mobile-only">
      <Offcanvas.Header closeButton closeVariant={darkMode ? "white" : undefined} />
      <Offcanvas.Body className="d-flex flex-column gap-3">{content}</Offcanvas.Body>
    </Offcanvas>
  </>
}

export default Sidebar
