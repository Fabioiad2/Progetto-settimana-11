import { Col } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { useGetpopQuery, useGetrockQuery, useGethiphopQuery } from "../redux/songapi"
import SongSection from "../components/SongSection"
import RowCard from "../components/RowCard"
import Card from "../components/Card"
import { playQueue } from "../redux/playerSlice"

function Home() {
  const dispatch = useDispatch()
  const recent = useSelector((state) => state.recent)

  return <>
    {recent.length > 0 && (
      <RowCard>
        <h2 className="page-title">Ascoltati di recente</h2>
        {recent.slice(0, 4).map((obj, i) => (
          <Col key={obj.id} sm={12} md={4} lg={3}>
            <Card
              image={obj.album.cover}
              artistName={obj.artist.name}
              artistId={obj.artist.id}
              songId={obj.id}
              song={obj}
              title={obj.title}
              onPlay={() => dispatch(playQueue({ queue: recent, index: i }))}
            />
          </Col>
        ))}
      </RowCard>
    )}
    <SongSection title="Pop" query={useGetpopQuery} />
    <SongSection title="Rock" query={useGetrockQuery} />
    <SongSection title="Hip Hop" query={useGethiphopQuery} />
  </>
}

export default Home