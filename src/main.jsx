import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import App from "./App";
import { store } from "./app/store";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
        <ToastContainer
          position="bottom-center"
          autoClose={2200}
          hideProgressBar
          closeButton={false}
          toastClassName="!bg-[#1a1a1a] !text-white !text-xs !font-medium !rounded-full !px-4 !py-2 !min-h-0 !shadow-md"
          bodyClassName="!p-0 !m-0"
          style={{ bottom: "80px" }}
        />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
