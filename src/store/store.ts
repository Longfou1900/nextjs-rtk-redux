import { Reducer } from './../../node_modules/redux/src/types/reducers';
import { configureStore } from "@reduxjs/toolkit";
import { count } from "console";
import { countSlide } from "../features/countSlice/countSlide";

export const makeStore = () => configureStore({
    reducer:{
        count: countSlide.reducer
    }
})

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
