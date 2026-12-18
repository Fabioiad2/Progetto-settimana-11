import { Button, Container, ListGroup, Spinner } from "react-bootstrap"
import { Link, useParams } from "react-router"
import { useDispatch, useSelector } from "react-redux"
import { FaHeart, FaPause, FaPlay, FaRegHeart } from "react-icons/fa"
import { useGetAlbumDetailQuery } from "../redux/songapi"
import { playQueue, togglePlay } from "../redux/playerSlice"
import { togglePreferiti } from "../redux/likedSlice"

const formatDuration = (seconds = 0) => {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${String(s).padStart(2, "0")}`
}

function Album() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { queue, index, isPlaying } = useSelector((s) => s.player)
  const liked = useSelector((s) => s.liked)
  const { currentData: album, isFetching, error } = useGetAlbumDetailQuery(id, { skip: !id })

  if (isFetching) {
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Caricamento...</span>
        </Spinner>
      </div>
    )
  }

  if (error || !album || album.error) {
    return (
      <Container className="py-5 text-center">
        <h2 className="page-title">Album non trovato</h2>
        <Button as={Link} to="/" variant="primary" className="rounded-pill px-4 mt-2">
          Torna alla home
        </Button>
      </Container>
    )
  }

  const albumInfo = {
    id: album.id,
    title: album.title,
    cover: album.cover,
    cover_medium: album.cover_medium,
  }

  const tracks = (album.tracks?.data ?? []).map((track) => ({
    ...track,
    album: track.album?.cover ? track.album : albumInfo,
    artist: track.artist?.name ? track.artist : album.artist,
  }))

  const totalDuration = album.duration ?? tracks.reduce((acc, t) => acc + (t.duration || 0), 0)
  const year = album.release_date?.slice(0, 4)
  const currentSongId = queue[index]?.id

  const handleTrackPlay = (trackIndex) => {
    if (currentSongId === tracks[trackIndex].id) {
      dispatch(togglePlay())
    } else {
      dispatch(playQueue({ queue: tracks, index: trackIndex }))
    }
  }

  return (
    <Container className="py-4">
      <div className="d-flex flex-column flex-md-row align-items-center align-items-md-end gap-4 mb-4">
        <img
          src={album.cover_medium || album.cover}
          alt={album.title}
          style={{ width: "220px", height: "220px", objectFit: "cover", borderRadius: "10px" }}
        />
        <div className="text-center text-md-start">
          <small className="text-uppercase fw-semibold text-secondary">Album</small>
          <h1 className="page-title mb-2">{album.title}</h1>
          <p className="mb-3">
            {album.artist?.name && (
              <>
                <Link
                  to={`/artista/${encodeURIComponent(album.artist.name)}`}
                  className="fw-semibold text-decoration-none"
                >
                  {album.artist.name}
                </Link>
                {" · "}
              </>
            )}
            {year && <>{year} · </>}
            {tracks.length} {tracks.length === 1 ? "brano" : "brani"} · {formatDuration(totalDuration)}
          </p>
          {tracks.length > 0 && (
            <Button
              variant="primary"
              className="rounded-pill px-4"
              onClick={() => dispatch(playQueue({ queue: tracks, index: 0 }))}
            >
              <FaPlay className="me-2" size={12} /> Riproduci album
            </Button>
          )}
        </div>
      </div>

      {tracks.length === 0 ? (
        <p className="text-secondary">Nessun brano trovato per questo album.</p>
      ) : (
        <ListGroup variant="flush">
          {tracks.map((track, i) => {
            const isCurrent = currentSongId === track.id
            const isTrackPlaying = isCurrent && isPlaying
            const isLiked = liked.some((s) => s.id === track.id)

            return (
              <ListGroup.Item
                key={track.id}
                className="d-flex align-items-center justify-content-between gap-3 bg-transparent text-reset border-secondary-subtle px-2 py-2"
              >
                <div className="d-flex align-items-center gap-3 flex-grow-1" style={{ minWidth: 0 }}>
                  <Button
                    variant="link"
                    className="p-0 text-reset"
                    style={{ width: "28px" }}
                    aria-label={isTrackPlaying ? `Pausa ${track.title}` : `Riproduci ${track.title}`}
                    onClick={() => handleTrackPlay(i)}
                  >
                    {isTrackPlaying ? <FaPause /> : isCurrent ? <FaPlay /> : <span className="text-secondary">{i + 1}</span>}
                  </Button>
                  <div className="text-truncate">
                    <div className={`fw-semibold text-truncate${isCurrent ? " text-success" : ""}`}>
                      {track.title}
                    </div>
                    <small className="text-secondary">{track.artist?.name}</small>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3 flex-shrink-0">
                  <small className="text-secondary">{formatDuration(track.duration)}</small>
                  <button
                    type="button"
                    className={`heart-btn${isLiked ? " is-liked" : ""}`}
                    aria-label={isLiked ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
                    onClick={() => dispatch(togglePreferiti(track))}
                  >
                    {isLiked ? <FaHeart className="heart" /> : <FaRegHeart className="heart" />}
                  </button>
                </div>
              </ListGroup.Item>
            )
          })}
        </ListGroup>
      )}
    </Container>
  )
}

export default Album
