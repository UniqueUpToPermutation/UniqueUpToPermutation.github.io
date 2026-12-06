// Serves the static export in out/ the way GitHub Pages would.
// Usage: node scripts/serve.mjs [port]   (run `npm run build` first)
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..", "out");
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 8000);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

if (!fs.existsSync(ROOT)) {
  console.error(`No build found at ${ROOT}. Run "npm run build" first.`);
  process.exit(1);
}

function send(res, status, file) {
  res.writeHead(status, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}

http
  .createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    let file = path.join(ROOT, decodeURIComponent(url.pathname));
    if (!file.startsWith(ROOT)) return res.writeHead(403).end();

    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      // Like GitHub Pages: /foo -> /foo/, then serve /foo/index.html.
      if (!url.pathname.endsWith("/")) {
        return res.writeHead(301, { Location: url.pathname + "/" + url.search }).end();
      }
      file = path.join(file, "index.html");
    }

    if (fs.existsSync(file)) return send(res, 200, file);

    const notFound = path.join(ROOT, "404.html");
    if (fs.existsSync(notFound)) return send(res, 404, notFound);
    res.writeHead(404).end("Not found");
  })
  .on("error", (err) => {
    if (err.code !== "EADDRINUSE") throw err;
    console.error(`Port ${PORT} is already in use. Stop the other server or pass a different port.`);
    process.exit(1);
  })
  .listen(PORT, () => console.log(`Serving out/ at http://localhost:${PORT}`));
