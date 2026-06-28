import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../redux/store";



// here i am sending token to every api, but this is not the perfect way- i will updage it later

const baseQuery = fetchBaseQuery({
    baseUrl: "https://accepted-camel-certainly.ngrok-free.app/api",
    prepareHeaders: (headers, { getState }) => {
        const token = (getState() as RootState).auth.token;
        if (token) {
            headers.set('authorization', `Bearer ${token}`);
        }
        return headers;
    },
});



export const api = createApi({

    reducerPath: "api",
    baseQuery: baseQuery,
    tagTypes: ["Incident", "Places", "Profile"],
    endpoints: builder => ({
        //injected endpoints
    })
})