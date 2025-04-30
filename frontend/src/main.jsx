import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { store } from "./store";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import axios from "axios";

axios.defaults.baseURL = "http://127.0.0.1:4000";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
      <App />
    </Provider>
  </StrictMode>
);
