import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { roomServiceApi } from "../../utils/axios";

export const submitRoomServiceRequest = createAsyncThunk(
  "roomService/submit",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await roomServiceApi.submit(payload);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const roomServiceSlice = createSlice({
  name: "roomService",
  initialState: {
    loading:  false,
    success:  false,
    error:    null,
    lastRequest: null,
  },
  reducers: {
    resetStatus(state) {
      state.success = false;
      state.error   = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitRoomServiceRequest.pending,   (state) => { state.loading = true; state.success = false; state.error = null; })
      .addCase(submitRoomServiceRequest.fulfilled, (state, action) => {
        state.loading     = false;
        state.success     = true;
        state.lastRequest = action.payload;
      })
      .addCase(submitRoomServiceRequest.rejected,  (state, action) => {
        state.loading = false;
        state.error   = action.payload;
      });
  },
});

export const { resetStatus } = roomServiceSlice.actions;
export default roomServiceSlice.reducer;
