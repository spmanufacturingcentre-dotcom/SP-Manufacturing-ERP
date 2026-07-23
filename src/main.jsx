import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";

import { BrowserRouter } from "react-router-dom";

import { ERPProvider } from "./context/ERPContext.jsx";


ReactDOM.createRoot(
  document.getElementById("root")
)
.render(

  <React.StrictMode>

    <BrowserRouter>

      <ERPProvider>

        <App />

      </ERPProvider>

    </BrowserRouter>

  </React.StrictMode>

);