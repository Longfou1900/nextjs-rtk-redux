import { configureStore } from "@reduxjs/toolkit";
import { countSlice } from "../features/countSlice/countSlide";
import { cartSlice } from "../features/countSlice/cartSlide";

export const makeStore = () => configureStore({
    reducer:{
        cart: cartSlice.reducer,
        count: countSlice.reducer
    }
})

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
