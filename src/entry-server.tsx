import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { ThemeProvider } from "./components/ThemeProvider";

/* Build-time only: scripts/prerender.mjs calls this and writes the result into
   dist/index.html, so crawlers, link previews and the very first paint get the
   real page instead of an empty shell. Keep it in step with src/main.tsx. */
export function render(): string {
  return renderToString(
    <React.StrictMode>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </React.StrictMode>,
  );
}
