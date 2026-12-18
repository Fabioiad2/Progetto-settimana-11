import { useParams } from "react-router"
import { useGetArtistDetailQuery } from "../redux/songapi"

function Artist() {
  const {name} = useParams()
  const query = useGetArtistDetailQuery(name)
  const artist = query?.data ?? []
  return <div> 
    <img src={artist.picture} alt="" />
    {artist.name}</div>
}

export default Artist