import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import store from "./app/store";
import ItemList from "./components/ItemList";
import 'bootstrap/dist/css/bootstrap.min.css';
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  // Provide Redux store to react app
  <Provider store={store}>
    <ItemList />
  </Provider>
);
