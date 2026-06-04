import { createSlice } from '@reduxjs/toolkit';
import { Reducer } from './../../../node_modules/redux/src/types/reducers';

const initializeValue = {
    value: 0
}

interface cartItemsInterface {
    id: number,
    name: string,
    image: string,
    price: number
}

const cartItemType : cartItemsInterface = {
    name: "",
    image: "",
    price: 0
}

const cartItems ={
    intems:[],
    totolQuantity: 0,
    totalAmount: 0
}

export const countSlide = createSlice({
    name: 'count',
    initialState: initializeValue,
    reducers:{

    }
})

export const {
    increment,
    decrement,
    resetValue
} = countSlice