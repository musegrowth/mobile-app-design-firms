// Serves dist/ at http://localhost:4322 with clean URLs. No dependencies.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, dirname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const port = Number(process.env.PORT) || 4322;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".xml": "application/xml", ".txt": "text/plain" };

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file = normalize(join(dist, url));
  if (!file.startsWith(dist)) { res.writeHead(403).end(); return; }
  try {
    if ((await stat(file)).isDirectory()) file = join(file, "index.html");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" }).end(body);
  } catch {
    // Folder links without a trailing slash, then the 404 page.
    try {
      const body = await readFile(join(file, "index.html"));
      res.writeHead(200, { "content-type": types[".html"] }).end(body);
    } catch {
      res.writeHead(404, { "content-type": types[".html"] }).end(await readFile(join(dist, "404.html")));
    }
  }
}).listen(port, () => console.log(`Serving dist/ at http://localhost:${port}`));
