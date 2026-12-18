import { Col } from "react-bootstrap"
import { useDispatch } from "react-redux"
import Card from "../components/Card"
import RowCard from "../components/RowCard"
import { playQueue } from "../redux/playerSlice"
export default function SongSection({ title, query }) {
  const { data, isLoading, error } = query()
  const dispatch = useDispatch()

  if (isLoading) return <RowCard><h2 className="page-title">{title}</h2><p>Caricamento...</p></RowCard>
  if (error) return <RowCard><h2 className="page-title">{title}</h2><p>Errore nel caricamento dei dati</p></RowCard>

  const songs = data?.data?.slice(0, 4) ?? []
  return (
    <RowCard>
      <h2 className="page-title">{title}</h2>
      {songs.map((obj, i) => (
        <Col key={obj.id} sm={12} md={4} lg={3}>
          <Card image={obj.album.cover} artistName={obj.artist.name} artistId={obj.artist.id} songId={obj.id} title={obj.title}
            song={obj}
            onPlay={() => dispatch(playQueue({ queue: songs, index: i }))} />
        </Col>
      ))}
    </RowCard>
  )
}
