import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { routes, SITE } from "./src/data/routes.js";

// GitHub Pages has no server routing, so each page gets its own HTML file
// with its own title, description and address.
function staticRoutes() {
  let out;
  return {
    name: "static-routes",
    apply: "build",
    configResolved: (config) => { out = resolve(config.root, config.build.outDir); },
    closeBundle() {
      // Fetch the main font early so headings don't wait for the stylesheet.
      const font = readdirSync(resolve(out, "assets")).find((f) => f.startsWith("mona-sans-latin-wdth"));
      const html = readFileSync(resolve(out, "index.html"), "utf8")
        .replace("</title>", `</title>\n    <link rel="preload" href="/portfolio/assets/${font}" as="font" type="font/woff2" crossorigin />`);
      writeFileSync(resolve(out, "index.html"), html);
      const home = routes[0];
      for (const route of routes.slice(1)) {
        const page = html
          .replaceAll(home.title, route.title)
          .replaceAll(home.description, route.description)
          .replaceAll(`content="${SITE}"`, `content="${SITE}${route.path.slice(1)}"`)
          .replace(`href="${SITE}"`, `href="${SITE}${route.path.slice(1)}"`);
        mkdirSync(resolve(out, `.${route.path}`), { recursive: true });
        writeFileSync(resolve(out, `.${route.path}index.html`), page);
      }
      copyFileSync(resolve(out, "index.html"), resolve(out, "404.html"));
    },
  };
}

export default defineConfig({
  plugins: [react(), staticRoutes()],
  base: "/portfolio/",
});
