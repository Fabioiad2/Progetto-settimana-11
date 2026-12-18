import { useParams } from "react-router"
import { Spinner } from "react-bootstrap"
import { useGetResearchSongQuery } from "../redux/songapi"

function SearchResults() {
  const { name } = useParams()
  const query = useGetResearchSongQuery(name)
  const results = query.data?.data ?? []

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
    </>}
  </>
}

export default SearchResults