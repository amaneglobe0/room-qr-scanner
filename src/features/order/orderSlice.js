import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { orderApi } from "../../utils/axios";

export const placeOrder = createAsyncThunk(
  "order/placeOrder",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await orderApi.create(payload);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const ORDER_STATUSES = ["Pending", "Accepted", "Preparing", "Delivered"];

const orderSlice = createSlice({
  name: "order",
  initialState: {
    currentOrder: JSON.parse(localStorage.getItem("lastOrder") || "null"),
    loading:      false,
    error:        null,
  },
  reducers: {
    updateStatus(state, action) {
      if (state.currentOrder) {
        state.currentOrder.status = action.payload;
        localStorage.setItem("lastOrder", JSON.stringify(state.currentOrder));
      }
    },
    clearOrder(state) {
      state.currentOrder = null;
      localStorage.removeItem("lastOrder");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending,   (state) => { state.loading = true; state.error = null; })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading      = false;
        state.currentOrder = action.payload;
        localStorage.setItem("lastOrder", JSON.stringify(action.payload));
      })
      .addCase(placeOrder.rejected,  (state, action) => {
        state.loading = false;
        state.error   = action.payload;
      });
  },
});

export const { updateStatus, clearOrder } = orderSlice.actions;
export const selectCurrentOrder = (state) => state.order.currentOrder;
export default orderSlice.reducer;
