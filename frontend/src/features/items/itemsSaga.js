import { call, put, takeLatest, select } from "redux-saga/effects";
import axios from "axios";
import {
  fetchItemsStart,
  fetchItemsSuccess,
  fetchItemsFailure,
  deleteItemStart,
  deleteItemSuccess,
  deleteItemFailure,
} from "./itemsSlice";

function fetchItemsApi(page, limit) {
  return axios.get(`http://localhost:3001/api/items?page=${page}&limit=${limit}`);
}

function deleteItemApi(id) {
  return axios.delete(`http://localhost:3001/api/items/${id}`);
}

function* fetchItemsWorker(action) {
  try {
    const state = yield select((state) => state.items);
    const nextPage = state.page;
    const res = yield call(fetchItemsApi, nextPage, action.payload.limit);

    yield put(
      fetchItemsSuccess({
        items: res.data,
        hasMore: res.data.length === action.payload.limit,
        nextPage: nextPage + 1,
      })
    );
  } catch (e) {
    yield put(fetchItemsFailure(e.message));
  }
}

// New worker saga for delete
function* deleteItemWorker(action) {
  try {
    yield call(deleteItemApi, action.payload);
    yield put(deleteItemSuccess(action.payload));
  } catch (e) {
    yield put(deleteItemFailure(e.message));
  }
}

// Watcher saga
export function* itemsWatcherSaga() {
  yield takeLatest("items/fetchItemsStart", fetchItemsWorker);
  yield takeLatest("items/deleteItemStart", deleteItemWorker);
}
