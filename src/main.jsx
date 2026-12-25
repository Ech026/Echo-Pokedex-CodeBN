import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { HashRouter } from "react-router";
import TeamProvider from "./context/TeamProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <TeamProvider>
        <App />
      </TeamProvider>
    </HashRouter>
  </StrictMode>,
);
