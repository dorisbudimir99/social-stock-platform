import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { WatchlistProvider } from "./context/WatchlistContext";
import { PortfolioProvider } from "./context/PortfolioContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <WatchlistProvider>
    <PortfolioProvider>
      <App />
    </PortfolioProvider>
  </WatchlistProvider>
);