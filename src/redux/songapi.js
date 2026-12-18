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
    })
})
export const { useGetResearchSongQuery, useGetArtistDetailQuery } = songApi
export default songApi