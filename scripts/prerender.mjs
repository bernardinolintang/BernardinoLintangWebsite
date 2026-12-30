/* Build-time prerender. Runs after `vite build` and `vite build --ssr`:
   renders the portfolio to HTML and writes it into dist/index.html, so the
   first paint, crawlers, link unfurlers and screenshots get the real page.
   The browser then hydrates it (see src/main.tsx). */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const serverDir = path.join(root, "dist-server");

const entry = fs.readdirSync(serverDir).find((f) => /^entry-server\.(m?js)$/.test(f));
if (!entry) throw new Error("dist-server/entry-server.js not found. Run `vite build --ssr src/entry-server.tsx --outDir dist-server` first.");

// The server render must not depend on a browser.
const { render } = await import(pathToFileURL(path.join(serverDir, entry)).href);
const html = render();

const indexPath = path.join(dist, "index.html");
const template = fs.readFileSync(indexPath, "utf8");
if (!template.includes("<!--app-html-->")) throw new Error("dist/index.html has no <!--app-html--> marker.");
fs.writeFileSync(indexPath, template.replace("<!--app-html-->", html));

// Guard: the prerendered page must carry the real content, not a loading or zero state.
const must = ["I build AI products that", "NUS DATA SCIENCE &amp; ANALYTICS", "Available Jul 2027", "1st / 86", "lintangbernardino@gmail.com"];
const bad = ["Loading…", "Checking backend", ">0</b>", "You are visitor"];
const out = fs.readFileSync(indexPath, "utf8");
const missing = must.filter((m) => !out.includes(m));
const found = bad.filter((m) => out.includes(m));
if (missing.length || found.length) {
  console.error("Prerender check failed.", { missing, found });
  process.exit(1);
}
fs.rmSync(serverDir, { recursive: true, force: true });
console.log(`Prerendered ${html.length.toLocaleString()} bytes of HTML into dist/index.html`);
