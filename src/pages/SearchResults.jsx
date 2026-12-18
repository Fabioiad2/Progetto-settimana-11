import { useSearchParams } from "react-router"
import { useDispatch } from "react-redux"
import { Col, Spinner } from "react-bootstrap"
import Card from "../components/Card"
import RowCard from "../components/RowCard"
import { useGetResearchSongQuery } from "../redux/songapi"
import { playQueue } from "../redux/playerSlice"

function SearchResults() {
  const [searchParams] = useSearchParams()
  const dispatch = useDispatch()
  const name = searchParams.get("q") ?? ""
  const query = useGetResearchSongQuery(name, { skip: !name })
  const results = query.data?.data ?? []

  if (!name) {
    return <h2>Inserisci un testo da cercare</h2>
  }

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
        {results.map((obj, i)=>{
          return <Col key={obj.id} sm={12} md={4} lg={3}>
          <Card image={obj.album.cover} artistName={obj.artist.name} artistId={obj.artist.id} songId={obj.id} song={obj} title={obj.title} onPlay={() => dispatch(playQueue({ queue: results, index: i }))}/>
          </Col>
        })}
      </RowCard>
    </>}
  </>
}

export default SearchResults
