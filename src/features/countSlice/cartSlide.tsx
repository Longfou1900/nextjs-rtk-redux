import { createSlice, PayloadAction } from "@reduxjs/toolkit";


interface CartItem {
   id: number;
   name: string;
   image: string;
   price: number;
   quantity: number;
}
interface CartSate {
  items: CartItem[];
  totalQuantity: number;
  totalAmount: number;
}

 const initialState: CartSate =  {
   items: [],
   totalQuantity: 0,
   totalAmount: 0
 }

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers:{
     addToCart: (state, actions: PayloadAction<CartItem>) => {
        const newItem = actions.payload;
        const existingItem = state.items.find(item => item.id === newItem.id);

        if(existingItem){
          //Item already exists
          existingItem.quantity += 1;
        } else {
          // new item by copy array of newItem
          state.items.push({ ...newItem, quantity: 1 });
        }
        state.totalQuantity +=  1;
        state.totalAmount += newItem.price;
     }, 
     removeFromCart: () => {
       //write logic and add 
     }
  }
})

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
