import { createSlice } from "@reduxjs/toolkit";

const initializeValue = {
  value: 0,
};

interface cartItemsInterface {
  id: number;
  name: string;
  image: string;
  price: number;
}

// const cartItemType : cartItemsInterface = {
//     name: "",
//     image: "",
//     price: 0
// }

// const cartItems ={
//     intems: cartItemType,
//     totolQuantity: 0,
//     totalAmount: 0
// }

export const countSlice = createSlice({
  name: "count",
  initialState: initializeValue,
  reducers: {
    increment: (state) => {
      // const incrementValue = action?.payload;
      // //upadte state when incrementValue has action/get action form payload
      // const value = incrementValue === undefined?action.payload : 1;
      // state.value += incrementValue;
      state.value += 1;
    },
    decrement: (state) => {
      //     const decrementValue = action.payload;
      //     //upadte state when decrementValue has action/get action form payload
      state.value -= 1;

      if (state.value <= 0) {
        state.value = 0;
      }
    },
    resetValue: (state) => {
      state.value = 0;
    },
  },
});

export const { increment, decrement, resetValue } = countSlice.actions;
