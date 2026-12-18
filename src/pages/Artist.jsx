import { useParams } from "react-router"
import { useDispatch } from "react-redux"
import { Col, Spinner } from "react-bootstrap"
import Card from "../components/Card"
import RowCard from "../components/RowCard"
import { useGetResearchSongQuery, useGetArtistTopSongsQuery } from "../redux/songapi"
import { playQueue } from "../redux/playerSlice"

function Artist() {
  const { nome } = useParams()
  const dispatch = useDispatch()
  const query = useGetResearchSongQuery(nome, { skip: !nome })
  const results = query.currentData?.data ?? []
  const normalizedName = nome?.toLowerCase() ?? ""
  const artist =
    results.find((t) => t.artist?.name?.toLowerCase() === normalizedName)?.artist ??
    results[0]?.artist
  const topSongs = useGetArtistTopSongsQuery(artist?.id, { skip: !artist?.id })

  if (query.isFetching || topSongs.isFetching) {
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Caricamento...</span>
        </Spinner>
      </div>
    )
  }

  if (query.error || topSongs.error || !artist) {
    return <h2 className="my-4">Artista non trovato</h2>
  }

  const songs = topSongs.currentData?.data ?? []
  const artistImage = artist.picture_medium || artist.picture_small || artist.picture

  return (
    <>
      <div className="my-4 text-center">
        {artistImage && (
          <img
            src={artistImage}
            alt={artist.name}
            style={{ width: "180px", borderRadius: "50%" }}
          />
        )}
        <h2>{artist.name}</h2>
      </div>
      {songs.length === 0 ? (
        <p className="text-center">Nessun brano trovato per questo artista.</p>
      ) : (
        <RowCard>
          <h2 className="page-title">Top brani</h2>
          {songs.map((obj, i) => (
            <Col key={obj.id} sm={12} md={4}>
              <Card
                image={obj.album?.cover}
                artistName={artist.name}
                artistId={artist.id}
                songId={obj.id}
                song={obj}
                title={obj.title}
                onPlay={() => dispatch(playQueue({ queue: songs, index: i }))}
              />
            </Col>
          ))}
        </RowCard>
      )}
    </>
  )
}

export default Artist
