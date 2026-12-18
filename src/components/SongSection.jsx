import { Col } from "react-bootstrap"
import Card from "../components/Card"
import RowCard from "../components/RowCard"
export default function SongSection({ title, query }) {
  const { data, isLoading, error } = query()

  if (isLoading) return <RowCard><h2 className="page-title">{title}</h2><p>Caricamento...</p></RowCard>
  if (error) return <RowCard><h2 className="page-title">{title}</h2><p>Errore nel caricamento dei dati</p></RowCard>

  const songs = data?.data?.slice(0, 4) ?? []
  return (
    <RowCard>
      <h2 className="page-title">{title}</h2>
      {songs.map(obj => (
        <Col key={obj.id}  sm={12} md={4} lg={3}>
          <Card image={obj.album.cover} artistName={obj.artist.name} artistId={obj.artist.id} title={obj.title} />
        </Col>
      ))}
    </RowCard>
  )
}
