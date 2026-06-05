"use client";

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../features/countSlice/cartSlide";
import { RootState } from "../store/store";
// import { addToCart, removeFromCart } from "@/features/countSlice/cartSlide";

// Sample product dataset matching your CartItem interface
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Minimalist Wireless Headphones",
    price: 299,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Mechanical Gaming Keyboard",
    price: 149,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Ultra-Light Matte Mouse",
    price: 79,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&auto=format&fit=crop&q=80",
  },
];

export default function CartDashboard() {
  const dispatch = useDispatch();
  
  // Grab state from your store setup. 
  // Note: Check your store.ts to verify if your reducer key is named 'cart'
  const { items, totalQuantity, totalAmount } = useSelector((state: RootState) => state.cart);

  return (
    <div className="p-6 bg-slate-50 min-h-screen text-slate-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 1. PRODUCT CATALOG */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold mb-6 text-slate-900">Products Store</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {MOCK_PRODUCTS.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <img src={product.image} alt={product.name} className="h-44 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-slate-800 truncate">{product.name}</h3>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-lg font-bold text-indigo-600">${product.price}</span>
                    <button
                      onClick={() => dispatch(addToCart({ ...product, quantity: 1 }))}
                      className="bg-slate-900 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-semibold transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. REAL-TIME REDUX CART DRAWER */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-fit sticky top-6">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Shopping Basket</h2>
          
          {items.length === 0 ? (
            <p className="text-sm text-slate-400 py-8 text-center">Your cart is empty.</p>
          ) : (
            <div className="divide-y divide-slate-100 my-4 max-h-60 overflow-y-auto pr-1">
              {items.map((item: any , index: number) => (
                <div key={`${item.id}-${index}`} className="flex items-center justify-between py-3">
                  <div className="min-w-0 flex-1 pr-2">
                    <p className="text-sm font-medium text-slate-800 truncate">{item.name}</p>
                    <p className="text-xs text-slate-400">${item.price} each</p>
                  </div>
                  
                  {/* Plus & Minus Action Interface */}
                  <div className="flex items-center gap-2 border border-slate-200 rounded-lg p-1 bg-slate-50">
                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-xs text-xs font-bold text-slate-600 hover:bg-red-50 hover:text-red-600 transition"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(addToCart(item))}
                      className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-xs text-xs font-bold text-slate-600 hover:bg-green-50 hover:text-green-600 transition"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STATE MONITORING FOOTER */}
          <div className="border-t border-slate-100 pt-4 space-y-2 mt-4">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Total Items Status:</span>
              <span className="font-semibold">{totalQuantity} items</span>
            </div>
            <div className="flex justify-between items-baseline pt-2">
              <span className="text-sm font-bold text-slate-900">Total Price:</span>
              <span className="text-xl font-black text-indigo-600">${totalAmount}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}