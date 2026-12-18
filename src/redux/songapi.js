import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const songApi = createApi({
    reducerPath:'songApi',
    baseQuery: fetchBaseQuery({
    baseUrl: "https://striveschool-api.herokuapp.com/api/deezer/",
  }),
    endpoints: (builder) => ({
        getResearchSong: builder.query({
            query: (songName) => `search?q=${songName}`
        })
    })
})
export const { useGetResearchSongQuery } = songApi
export default songApi