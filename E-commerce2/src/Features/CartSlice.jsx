import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
  name: "addToCart",
  initialState: {
    items: JSON.parse(localStorage.getItem("items") || "[]"),
  },
  reducers: {
    addItems: (state, actions) => {
      let newItems = actions.payload;
      state.items.push(newItems);
      localStorage.setItem("items", JSON.stringify(state.items));
    },

    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload.id);
      localStorage.setItem("items", JSON.stringify(state.items));
    },
  },
});

export const { addItems, removeItem } = cartSlice.actions;

export default cartSlice.reducer;
