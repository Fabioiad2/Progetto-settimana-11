import { Col } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router"
import Card from "../components/Card"
import RowCard from "../components/RowCard"
import { playQueue } from "../redux/playerSlice"

function Favorites() {
  const dispatch = useDispatch()
  const preferiti = useSelector((state) => state.liked)

  return (
    <RowCard>
      <h2 className="page-title">I tuoi preferiti</h2>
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
