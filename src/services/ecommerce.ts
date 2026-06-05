import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { ProductType } from "../lib/products";

export const ecommerceApi = createApi({
    reducerPath: 'ecommerceApi',
    baseQuery: fetchBaseQuery({baseUrl: process.env.NEXT_PUBLIC_ISHOP_BASE_URL}),
    endpoints: (builder) => ({
        //getAllProducts
        getAllProduct: builder.query({
            query: () => `/products`
        })
    })
})

export const {
    useGetAllProductQuery //when created custom hook correctly can get this
} = ecommerceApi;