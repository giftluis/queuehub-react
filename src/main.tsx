// src/main.tsx - CORRECTED

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"; // <-- Import the main App component
import "./index.css"; // Assuming you have an index.css

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* ✅ FIX: Mount the App component to enable routing */}
    <App /> 
  </React.StrictMode>
);