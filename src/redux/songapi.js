import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const songApi = createApi({
    reducerPath:'songApi',
    baseQuery: fetchBaseQuery({
    baseUrl: "https://striveschool-api.herokuapp.com/api/deezer/",
  }),
    endpoints: (builder) => ({
        getResearchSong: builder.query({
            query: (songName) => `search?q=${songName}`
        }),
         getArtistDetail: builder.query({
            query: (songName) => `artist/${songName}`
        }),
         getpop: builder.query({
            query: () => `search?q=pop`
        }),
         getrock: builder.query({
            query: () => `search?q=rock`
        }),
         gethiphop: builder.query({
            query: () => `search?q=hiphop`
        }),
    })
})
export const { useGetResearchSongQuery, useGetArtistDetailQuery, useGetpopQuery, useGetrockQuery, useGethiphopQuery } = songApi
export default songApi