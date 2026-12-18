import { Card as BootstrapCard, CardBody } from "react-bootstrap";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { FaHeart, FaRegHeart, FaPlay, FaPause } from "react-icons/fa";
import { togglePlay } from "../redux/playerSlice";
import { togglePreferiti } from "../redux/likedSlice";
import "./Card.css";

export default function Card({ image, artistName, title, songId, song, onPlay }) {
  const dispatch = useDispatch();
  const { queue, index, isPlaying } = useSelector((s) => s.player);
  const liked = useSelector((s) => s.liked);
  const isCurrent = songId !== undefined && queue[index]?.id === songId;
  const isCardPlaying = isCurrent && isPlaying;
  const isLiked = songId !== undefined && liked.some((s) => s.id === songId);

  // se il brano e' gia' quello corrente: play/pausa, altrimenti lo fa partire
  const handleClick = () => {
    if (isCurrent) dispatch(togglePlay());
    else if (onPlay) onPlay();
  };

  const handleLike = () => {
    if (song) dispatch(togglePreferiti(song));
  };

  return <BootstrapCard className={`song-card${isCurrent ? " is-current" : ""}${isCardPlaying ? " is-playing" : ""}`}>
      <div className="cover-wrap">
        <img
          src={image}
          alt=""
          onClick={handleClick}
          style={{ cursor: onPlay ? "pointer" : "default" }}
        />
        {onPlay && (
          <button
            type="button"
            className="play-overlay"
            aria-label={isCardPlaying ? "Pausa" : "Riproduci"}
            onClick={handleClick}
          >
            {isCardPlaying ? <FaPause /> : <FaPlay />}
          </button>
        )}
      </div>
      <CardBody>
      <p className="meta">Track: &ldquo;{title}&rdquo;</p>
      <p className="meta">
        Artist:{" "}
        {artistName ? (
          <Link to={`/artista/${encodeURIComponent(artistName)}`}>{artistName}</Link>
        ) : (
          artistName
        )}
      </p>
      {song?.album?.id && song?.album?.title && (
        <p className="meta">
          Album: <Link to={`/album/${song.album.id}`}>{song.album.title}</Link>
        </p>
      )}
      <button
        type="button"
        className={`heart-btn${isLiked ? " is-liked" : ""}`}
        aria-label={isLiked ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
        onClick={handleLike}
      >
        {isLiked ? <FaHeart className="heart" /> : <FaRegHeart className="heart" />}
      </button>
      </CardBody>
  </BootstrapCard>
}
