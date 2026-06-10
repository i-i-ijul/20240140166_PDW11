import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css"; // Pastikan file ini ada, atau hapus baris ini jika tidak ada
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
