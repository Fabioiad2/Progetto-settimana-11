import { Button } from "react-bootstrap"
import { Link } from "react-router"

export default function SearchNotFound() {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center text-center py-5 my-5">
      <h1 className="page-title mb-2">Pagina di ricerca non trovata</h1>
      <p className="text-secondary mb-4">
        Usa la barra di ricerca per cercare un brano o un artista.
      </p>
      <div className="d-flex gap-2">
        <Button as={Link} to="/search" variant="primary" className="rounded-pill px-4">
          Vai alla ricerca
        </Button>
        <Button as={Link} to="/" variant="outline-secondary" className="rounded-pill px-4">
          Torna alla home
        </Button>
      </div>
    </div>
  )
}