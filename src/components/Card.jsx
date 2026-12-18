import { Card as BootstrapCard, CardBody } from "react-bootstrap";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { FaRegHeart, FaPlay, FaPause } from "react-icons/fa";
import { togglePlay } from "../redux/playerSlice";

export default function Card({ image, artistName, artistId, title, songId, onPlay }) {
  const dispatch = useDispatch();
  const { queue, index, isPlaying } = useSelector((s) => s.player);
  const isCurrent = songId !== undefined && queue[index]?.id === songId;
  const isCardPlaying = isCurrent && isPlaying;

  // se il brano e' gia' quello corrente: play/pausa, altrimenti lo fa partire
  const handleClick = () => {
    if (isCurrent) dispatch(togglePlay());
    else if (onPlay) onPlay();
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
        {artistId ? (
          <Link to={`/artist/${artistId}`}>{artistName}</Link>
        ) : (
          artistName
        )}
      </p>
      <FaRegHeart className="heart" />
      </CardBody>
  </BootstrapCard>
}
