import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { menuApi } from "../../utils/axios";

// Async thunk — fetches menu items for a category from axios (static API simulation)
export const fetchMenuItems = createAsyncThunk(
  "menu/fetchMenuItems",
  async (categoryId, { rejectWithValue }) => {
    try {
      const response = await menuApi.getByCategory(categoryId);
      return { categoryId, items: response.data };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const menuSlice = createSlice({
  name: "menu",
  initialState: {
    activeCategory:  null,
    categories:      [],
    itemsByCategory: {},  // { beverages: [...], breakfast: [...] }
    loading:         false,
    error:           null,
  },
  reducers: {
    setCategories(state, action) {
      state.categories = action.payload;
    },
    setActiveCategory(state, action) {
      state.activeCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenuItems.pending, (state) => {
        state.loading = true;
        state.error   = null;
      })
      .addCase(fetchMenuItems.fulfilled, (state, action) => {
        state.loading = false;
        state.itemsByCategory[action.payload.categoryId] = action.payload.items;
      })
      .addCase(fetchMenuItems.rejected, (state, action) => {
        state.loading = false;
        state.error   = action.payload;
      });
  },
});

export const { setCategories, setActiveCategory } = menuSlice.actions;
export default menuSlice.reducer;
