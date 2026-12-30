import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App, { isStatsPath } from "./App";
import { ThemeProvider } from "./components/ThemeProvider";
import "./index.css";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";

const tree = (
  <React.StrictMode>
    <ThemeProvider>
      <App />
      <SpeedInsights />
      <Analytics />
    </ThemeProvider>
  </React.StrictMode>
);

const root = document.getElementById("root")!;

/* The portfolio is prerendered into #root at build time, so it is hydrated rather
   than rebuilt. /stats is a different page that shares the same index.html, so it
   starts fresh. */
if (root.firstElementChild && !isStatsPath()) {
  hydrateRoot(root, tree);
} else {
  root.textContent = "";
  createRoot(root).render(tree);
}
