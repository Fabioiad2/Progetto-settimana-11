import { Button, Col } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router"
import Card from "../components/Card"
import RowCard from "../components/RowCard"
import { playQueue } from "../redux/playerSlice"
import { clearPreferiti } from "../redux/likedSlice"

const formatTotalDuration = (songs) => {
  const totalSec = songs.reduce((acc, s) => acc + (s.duration || 0), 0)
  const min = Math.floor(totalSec / 60)
  const sec = totalSec % 60
  return `${min}:${String(sec).padStart(2, "0")}`
}

function Favorites() {
  const dispatch = useDispatch()
  const preferiti = useSelector((state) => state.liked)

  return (
    <RowCard>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div>
          <h2 className="page-title mb-1">I tuoi preferiti</h2>
          {preferiti.length > 0 && (
            <small className="text-secondary">
              {preferiti.length} {preferiti.length === 1 ? "brano" : "brani"} · Durata totale {formatTotalDuration(preferiti)}
            </small>
          )}
        </div>
        {preferiti.length > 0 && (
          <div className="d-flex gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => dispatch(playQueue({ queue: preferiti, index: 0 }))}
            >
              Riproduci tutti
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => dispatch(clearPreferiti())}
            >
              Svuota
            </Button>
          </div>
        )}
      </div>
      {preferiti.length === 0 ? (
        <p>
          Nessun brano tra i preferiti. <Link to="/">Torna alla home</Link>
        </p>
      ) : (
        preferiti.map((obj, i) => (
          <Col key={obj.id} sm={12} md={4} lg={3}>
            <Card
              image={obj.album.cover}
              artistName={obj.artist.name}
              artistId={obj.artist.id}
              songId={obj.id}
              song={obj}
              title={obj.title}
              onPlay={() => dispatch(playQueue({ queue: preferiti, index: i }))}
            />
          </Col>
        ))
      )}
    </RowCard>
  )
}

export default Favorites
