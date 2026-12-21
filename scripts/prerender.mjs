// Build-time prerendering: renders the React app to static HTML so crawlers,
// link-preview bots and AI agents receive real portfolio content.
// Runs after `vite build` (client) and `vite build --ssr` (server entry).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const ROOT_MARKER = '<div id="root"></div>';

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
if (!template.includes(ROOT_MARKER)) {
  throw new Error(`prerender: ${ROOT_MARKER} not found in dist/index.html`);
}

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const renderPage = (url, extraHead = "") => {
  const html = template.replace(ROOT_MARKER, `<div id="root">${render(url)}</div>`);
  return extraHead ? html.replace("</head>", `${extraHead}\n  </head>`) : html;
};

// Home page (the only indexable route).
fs.writeFileSync(path.join(distDir, "index.html"), renderPage("/"));

// Vercel serves dist/404.html with a real 404 status for unknown paths.
fs.writeFileSync(
  path.join(distDir, "404.html"),
  renderPage("/404", '    <meta name="robots" content="noindex" />'),
);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log("prerender: wrote dist/index.html and dist/404.html");
