import { Card as BootstrapCard, CardBody } from "react-bootstrap";
import { Link } from "react-router";

export default function Card({ image, artistName, title }) {
  return <BootstrapCard>
      <img src={image} alt="" />
      <CardBody>
      <h4>{title}</h4>
      <Link to={`/artist/${title}`}>
      {artistName}
      </Link>
      </CardBody>
  </BootstrapCard>
}