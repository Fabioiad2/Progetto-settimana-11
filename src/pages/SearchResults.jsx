import { useParams } from "react-router"
import { Col, Spinner } from "react-bootstrap"
import Card from "../components/Card"
import RowCard from "../components/RowCard"
import { useGetResearchSongQuery } from "../redux/songapi"

function SearchResults() {
  const { name } = useParams()
  const query = useGetResearchSongQuery(name)
  const results = query.data?.data ?? []

  console.log(results);
  

  if (query.isLoading) {
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Caricamento...</span>
        </Spinner>
      </div>
    )
  }

  return <>
    {query.isSuccess && results.length <= 0 && <h2>Non ci sono risultati corrispondenti</h2>}
    {results.length > 0 && <>
      <p>risultati trovati: {results.length}</p>
      <RowCard>
        {results.map(obj=>{
          return <Col key={obj.id} sm={12} md={4} lg={3}>
          <Card image={obj.album.cover} artistName={obj.artist.name} artistId={obj.artist.id} title={obj.title}/>
          </Col>
        })}
      </RowCard>
    </>}
  </>
}

export default SearchResults