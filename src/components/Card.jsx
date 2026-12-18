import { Card as BootstrapCard, CardBody } from "react-bootstrap";
import { Link } from "react-router";
import { FaRegHeart } from "react-icons/fa";

export default function Card({ image, artistName, artistId, title, onPlay }) {
  return <BootstrapCard className="song-card">
      <img
        src={image}
        alt=""
        onClick={onPlay}
        style={{ cursor: onPlay ? "pointer" : "default" }}
      />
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
