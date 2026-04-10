import { configureStore } from "@reduxjs/toolkit";
import menuReducer      from "../features/menu/menuSlice";
import cartReducer      from "../features/cart/cartSlice";
import orderReducer     from "../features/order/orderSlice";
import roomServiceReducer from "../features/roomService/roomServiceSlice";
import appReducer       from "../features/app/appSlice";

export const store = configureStore({
  reducer: {
    app:         appReducer,
    menu:        menuReducer,
    cart:        cartReducer,
    order:       orderReducer,
    roomService: roomServiceReducer,
  },
});
