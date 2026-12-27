import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

// Знаходимо <div id="root"> у public/index.html і "вмикаємо" в ньому React
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
