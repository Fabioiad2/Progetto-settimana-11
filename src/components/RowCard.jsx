import { Container, Row } from "react-bootstrap"

const RowCard = ({ children }) => {
  return (
    <Container>
      <Row>{children}</Row>
    </Container>
  )
}

export default RowCard