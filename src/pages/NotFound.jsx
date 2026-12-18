import { Button } from "react-bootstrap"
import { Link } from "react-router"

function NotFound() {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center text-center py-5 my-5">
      <h1 className="display-1 fw-bold mb-2">404</h1>
      <h2 className="page-title mb-2">Pagina non trovata</h2>
      <p className="text-secondary mb-4">
        L&rsquo;indirizzo che hai cercato non esiste o è stato spostato.
      </p>
      <Button as={Link} to="/" variant="primary" className="rounded-pill px-4">
        Torna alla home
      </Button>
    </div>
  )
}

export default NotFound