/**
 * Serves the built site the way GitHub Pages does, for a last look before pushing.
 *
 *   npm run build && npm run preview
 *
 * Uses only Node's standard library.
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve("build/client");
const port = Number(process.env.PORT ?? 4173);

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

/** The file GitHub Pages would send for a path, or undefined for a 404. */
function fileFor(urlPath: string): string | undefined {
  const path = join(root, normalize(decodeURIComponent(urlPath)));
  if (!path.startsWith(root)) return undefined;
  if (existsSync(path) && statSync(path).isFile()) return path;
  const index = join(path, "index.html");
  if (existsSync(index)) return index;
  return undefined;
}

if (!existsSync(root)) {
  console.error("build/client does not exist yet. Run `npm run build` first.");
  process.exit(1);
}

createServer((request, response) => {
  const urlPath = new URL(request.url ?? "/", "http://localhost").pathname;
  const file = fileFor(urlPath);
  if (file) {
    response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
    response.end(readFileSync(file));
  } else {
    response.writeHead(404, { "content-type": types[".html"] });
    response.end(readFileSync(join(root, "404.html")));
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Preview at http://127.0.0.1:${port}/  (Ctrl+C to stop)`);
});
