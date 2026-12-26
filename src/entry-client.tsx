import "@fontsource-variable/schibsted-grotesk/index.css";
import "./index.css";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
// The production page is prerendered. The development page starts empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
