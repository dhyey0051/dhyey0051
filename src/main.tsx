import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

import "./styles/globals.css";
import "./styles/typography.css";
import "./styles/animations.css";

const boot = document.getElementById("boot");
if (boot) boot.remove();

const root = document.getElementById("root");
if (!root) throw new Error("Root element missing");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
