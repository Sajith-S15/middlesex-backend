"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const app_1 = __importDefault(require("./app"));
const env_1 = require("./config/env");
const preferredPort = env_1.env.port;
const MAX_TRIES = 25;
function listenOnPort(port, attempt) {
    if (attempt >= MAX_TRIES) {
        console.error(`[backend] Could not find a free port after ${MAX_TRIES} attempts (tried ${preferredPort}–${preferredPort + MAX_TRIES - 1}). Close the other process or set PORT in .env.`);
        process.exit(1);
    }
    const server = http_1.default.createServer(app_1.default);
    server.once("error", (err) => {
        if (err.code === "EADDRINUSE") {
            const next = port + 1;
            console.warn(`[backend] Port ${port} is already in use — trying ${next}…`);
            listenOnPort(next, attempt + 1);
        }
        else {
            console.error("[backend] Server error:", err.message);
            process.exit(1);
        }
    });
    server.listen(port, () => {
        console.log(`[backend] API: http://localhost:${port}  (routes under /api)`);
        console.log(`[backend] Web app (styled UI): http://127.0.0.1:3000 — use that URL in the browser`);
        if (port !== preferredPort) {
            console.warn(`[backend] Using port ${port} instead of ${preferredPort}. If browser API calls fail, add to frontend/.env.local:\n` +
                `NEXT_PUBLIC_API_URL=http://localhost:${port}/api`);
        }
    });
}
listenOnPort(preferredPort, 0);
