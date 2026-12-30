import { Suspense, lazy } from "react";
import ErrorBoundary from "./ErrorBoundary";
import Portfolio from "./components/Portfolio";

/* The portfolio is imported directly (not lazily) so it can be prerendered into the
   HTML at build time (see scripts/prerender.mjs). Only the private analytics
   dashboard at /stats is split out. */
const StatsPage = lazy(() => import("./components/StatsPage"));

export const isStatsPath = () =>
  typeof window !== "undefined" && window.location.pathname.replace(/\/+$/, "") === "/stats";

export default function App() {
  return (
    <ErrorBoundary>
      {isStatsPath() ? (
        <Suspense fallback={<div style={{ padding: 24, fontFamily: "system-ui" }}>Opening the dashboard…</div>}>
          <StatsPage />
        </Suspense>
      ) : (
        <Portfolio />
      )}
    </ErrorBoundary>
  );
}
