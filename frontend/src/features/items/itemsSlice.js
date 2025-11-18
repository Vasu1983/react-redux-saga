import { createSlice } from "@reduxjs/toolkit"; // To create slice with actions and reducers

// Initial state for items slice
const initialState = {
  data: [], // Array to store items fetched
  loading: false, // Loading flag
  error: null, // Store error strings if any
  page: 1, // Current page for pagination
  hasMore: true, // Flag to indicate if more items exist
};

// Create a slice with name, initial state, and reducers for fetch lifecycle
const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    // Start fetching items
    fetchItemsStart(state) {
      state.loading = true;
      state.error = null;
    },
    // Successful fetch appends new items to list and updates page and hasMore
    fetchItemsSuccess(state, action) {
      state.data = [...state.data, ...action.payload.items]; // Append new items array
      state.hasMore = action.payload.hasMore; // Update if more pages exist
      state.loading = false;
      state.page = action.payload.nextPage; // Advance page number for next fetch
    },
    // Error handling for fetch
    fetchItemsFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    // Delete item start
    deleteItemStart(state, action) {
      state.loading = true;
      state.error = null;
    },
    // Delete item success
    deleteItemSuccess(state, action) {
      state.loading = false;
      state.data = state.data.filter(item => item._id !== action.payload);
    },
    // Delete item failure
    deleteItemFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    // Resets items slice to initial state (used on refresh)
    resetItems(state) {
      Object.assign(state, initialState);
    },
  },
});

export const {
  fetchItemsStart,
  fetchItemsSuccess,
  fetchItemsFailure,
  deleteItemFailure,
    deleteItemStart,
    deleteItemSuccess,  
  resetItems,
} = itemsSlice.actions;

export default itemsSlice.reducer;
