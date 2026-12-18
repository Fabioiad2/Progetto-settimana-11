import { useState } from "react"
import { useSearchParams } from "react-router"
import { useDispatch } from "react-redux"
import { Col, Form, Spinner } from "react-bootstrap"
import Card from "../components/Card"
import RowCard from "../components/RowCard"
import { useGetResearchSongQuery } from "../redux/songapi"
import { playQueue } from "../redux/playerSlice"

function SearchResults() {
  const [searchParams] = useSearchParams()
  const dispatch = useDispatch()
  const [sortBy, setSortBy] = useState("relevance")
  const name = searchParams.get("q") ?? ""
  const query = useGetResearchSongQuery(name, { skip: !name })
  const results = query.currentData?.data ?? []

  const sortedResults =
    sortBy === "title"
      ? results.toSorted((a, b) => a.title.localeCompare(b.title))
      : sortBy === "duration"
        ? results.toSorted((a, b) => a.duration - b.duration)
        : results

  if (!name) {
    return <h2>Inserisci un testo da cercare</h2>
  }

  if (query.isFetching) {
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Caricamento...</span>
        </Spinner>
      </div>
    )
  }

  if (query.isError) {
    return <h2 className="my-4">Errore durante la ricerca. Riprova più tardi.</h2>
  }

  return <>
    {query.isSuccess && results.length <= 0 && <h2>Non ci sono risultati corrispondenti</h2>}
    {sortedResults.length > 0 && <>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <p className="mb-0">Risultati per &ldquo;{name}&rdquo;: {sortedResults.length}</p>
        <Form.Select
          size="sm"
          aria-label="Ordina risultati"
          style={{ width: "auto" }}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="relevance">Rilevanza</option>
          <option value="title">Titolo (A-Z)</option>
          <option value="duration">Durata</option>
        </Form.Select>
      </div>
      <RowCard>
        {sortedResults.map((obj, i)=>{
          return <Col key={obj.id} sm={12} md={4} lg={3}>
          <Card image={obj.album.cover} artistName={obj.artist.name} artistId={obj.artist.id} songId={obj.id} song={obj} title={obj.title} onPlay={() => dispatch(playQueue({ queue: sortedResults, index: i }))}/>
          </Col>
        })}
      </RowCard>
    </>}
  </>
}

export default SearchResults
