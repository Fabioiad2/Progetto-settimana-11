import { useParams } from "react-router"
import { Col, Spinner } from "react-bootstrap"
import Card from "../components/Card"
import RowCard from "../components/RowCard"
import { useGetArtistDetailQuery, useGetArtistTopSongsQuery } from "../redux/songapi"

function Artist() {
  const { name } = useParams()
  const query = useGetArtistDetailQuery(name)
  const topSongs = useGetArtistTopSongsQuery(name)

  if (query.isLoading || topSongs.isLoading) {
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Caricamento...</span>
        </Spinner>
      </div>
    )
  }

  if (query.error || topSongs.error) {
    return <h2 className="my-4">Artista non trovato</h2>
  }

  const artist = query.data ?? {}
  const songs = topSongs.data?.data ?? []

  return (
    <>
      <div className="my-4 text-center">
        <img
          src={artist.picture_medium}
          alt={artist.name}
          style={{ width: "180px", borderRadius: "50%" }}
        />
        <h2>{artist.name}</h2>
      </div>
      {songs.length > 0 && (
        <RowCard>
          <h2 className="page-title">Top brani</h2>
          {songs.map((obj) => (
            <Col key={obj.id} sm={12} md={4}>
              <Card
                image={obj.album.cover}
                artistName={artist.name}
                artistId={artist.id}
                title={obj.title}
              />
            </Col>
          ))}
        </RowCard>
      )}
    </>
  )
}

export default Artist
