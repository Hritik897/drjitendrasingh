const http = require("http");
const fs = require("fs");
const path = require("path");
const { execSync, exec } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
const DIST = path.join(ROOT, "dist");
const PORT = Number(process.env.PORT) || 4173;
const HOST = "127.0.0.1";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8"
};

function runBuild() {
  execSync("npm run build", { cwd: ROOT, stdio: "inherit" });
}

console.log("Building Vision Care site...");
runBuild();

const server = http.createServer((req, res) => {
  const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const cleanPath = reqPath === "/" ? "/index.html" : reqPath;
  const filePath = path.join(DIST, cleanPath.replace(/^\/+/, ""));

  if (!filePath.startsWith(DIST) || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`Dev server running at http://${HOST}:${PORT}`);
  console.log("Watching src/ for changes...");
});

let rebuildTimer = null;
fs.watch(SRC, { recursive: true }, (_eventType, filename) => {
  if (!filename) return;
  clearTimeout(rebuildTimer);
  rebuildTimer = setTimeout(() => {
    console.log(`Detected change in src/${filename}, rebuilding...`);
    exec("npm run build", { cwd: ROOT }, (err, stdout, stderr) => {
      if (err) {
        console.error(stderr || err.message);
        return;
      }
      if (stdout) process.stdout.write(stdout);
    });
  }, 300);
});
