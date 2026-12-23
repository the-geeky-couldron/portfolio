import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/mona-sans/wdth.css";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "./lib/router.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider>
      <App />
    </RouterProvider>
  </React.StrictMode>,
);
