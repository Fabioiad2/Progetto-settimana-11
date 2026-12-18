import { Card as BootstrapCard } from "react-bootstrap";

export default function Card({ image, artistName, title }) {
  return <BootstrapCard>
      <img src={image} alt="" />
      <h4>{title}</h4>
      <p>{artistName}</p>
  </BootstrapCard>
}