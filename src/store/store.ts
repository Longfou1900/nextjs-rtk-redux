import { configureStore } from "@reduxjs/toolkit";
import { countSlice } from "../features/countSlice/countSlide";
import { cartSlice } from "../features/countSlice/cartSlide";
import { ecommerceApi } from "../services/ecommerce";

export const makeStore = () => configureStore({
    reducer:{
        cart: cartSlice.reducer,
        count: countSlice.reducer,
        [ecommerceApi.reducerPath]: ecommerceApi.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(ecommerceApi.middleware)

})

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
