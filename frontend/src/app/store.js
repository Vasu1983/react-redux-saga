import { configureStore } from "@reduxjs/toolkit"; // Redux Toolkit function to create store
import createSagaMiddleware from "redux-saga"; // Creates middleware for Redux Saga
import itemsReducer from "../features/items/itemsSlice"; // Import slice reducer
import { itemsWatcherSaga } from "../features/items/itemsSaga"; // Import watcher saga

const sagaMiddleware = createSagaMiddleware(); // Create saga middleware instance

// Configure store with slice reducer and saga middleware
const store = configureStore({
  reducer: {
    items: itemsReducer, // Assign items slice reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware), // Replace thunk with saga middleware
});

sagaMiddleware.run(itemsWatcherSaga); // Run saga middleware with watcher saga

export default store; // Export configured store
  