import { useGetpopQuery, useGetrockQuery, useGethiphopQuery } from "../redux/songapi"
import SongSection from "../components/SongSection"



function Home() {
  return <>
    <SongSection title="Pop" query={useGetpopQuery} />
    <SongSection title="Rock" query={useGetrockQuery} />
    <SongSection title="Hip Hop" query={useGethiphopQuery} />
  </>
}

export default Home