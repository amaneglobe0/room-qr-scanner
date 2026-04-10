import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
  try { return JSON.parse(localStorage.getItem("cart") || "[]"); }
  catch { return []; }
};

const saveCart = (items) =>
  localStorage.setItem("cart", JSON.stringify(items));

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: loadCart(),
  },
  reducers: {
    addItem(state, action) {
      const item = action.payload;
      const idx  = state.items.findIndex((i) => i.id === item.id);
      if (idx > -1) state.items[idx].qty += 1;
      else state.items.push({ ...item, qty: 1 });
      saveCart(state.items);
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
      saveCart(state.items);
    },
    increaseQty(state, action) {
      const idx = state.items.findIndex((i) => i.id === action.payload);
      if (idx > -1) state.items[idx].qty += 1;
      saveCart(state.items);
    },
    decreaseQty(state, action) {
      const idx = state.items.findIndex((i) => i.id === action.payload);
      if (idx > -1) {
        if (state.items[idx].qty <= 1) state.items.splice(idx, 1);
        else state.items[idx].qty -= 1;
      }
      saveCart(state.items);
    },
    clearCart(state) {
      state.items = [];
      saveCart([]);
    },
  },
});

export const { addItem, removeItem, increaseQty, decreaseQty, clearCart } = cartSlice.actions;

// Selectors
export const selectCartItems     = (state) => state.cart.items;
export const selectCartCount     = (state) => state.cart.items.reduce((s, i) => s + i.qty, 0);
export const selectCartTotal     = (state) =>
  state.cart.items.reduce((s, i) => s + i.price * i.qty, 0);

export default cartSlice.reducer;
