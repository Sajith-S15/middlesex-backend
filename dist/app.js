"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const routes_1 = __importDefault(require("./routes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
}));
app.use(express_1.default.json());
app.get("/", (_req, res) => {
    res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>Middlesex API (backend)</title>
  <style>
    body{font-family:system-ui,sans-serif;max-width:36rem;margin:2rem auto;padding:0 1rem;line-height:1.5;color:#0f172a;background:#f8fafc}
    a{color:#059669;font-weight:600}
    code{background:#e2e8f0;padding:0.15rem 0.35rem;border-radius:0.25rem}
  </style>
</head>
<body>
  <h1>Backend API — not the website</h1>
  <p>You are on the <strong>API server</strong> (this tab). The full styled web app runs on a different port.</p>
  <p><strong>Open the app here:</strong> <a href="http://127.0.0.1:3000">http://127.0.0.1:3000</a> (or <a href="http://localhost:3000">localhost:3000</a>)</p>
  <p>JSON endpoints live under <code>/api</code>.</p>
</body>
</html>`);
});
app.use("/api", routes_1.default);
exports.default = app;
