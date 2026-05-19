import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const book = action.payload;
      const existingBook = state.cartItems.find(
        (item) => item.id === book.id
      );

      if (existingBook) {
        existingBook.quantity += 1;
      } else {
        state.cartItems.push({
          ...book,
          quantity: 1,
        });
      }
    },

    increaseQuantity: (state, action) => {
      const book = state.cartItems.find(
        (item) => item.id === action.payload
      );

      if (book) {
        book.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const book = state.cartItems.find(
        (item) => item.id === action.payload
      );

      if (book) {
        if (book.quantity > 1) {
          book.quantity -= 1;
        } else {
          state.cartItems = state.cartItems.filter(
            (item) => item.id !== action.payload
          );
        }
      }
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );
    },

    clearCart: (state) => {
      state.cartItems = [];
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;