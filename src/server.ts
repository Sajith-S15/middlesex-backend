import http from "http";
import app from "./app";
import { env } from "./config/env";

const preferredPort = env.port;
const MAX_TRIES = 25;

function listenOnPort(port: number, attempt: number): void {
  if (attempt >= MAX_TRIES) {
    console.error(
      `[backend] Could not find a free port after ${MAX_TRIES} attempts (tried ${preferredPort}–${preferredPort + MAX_TRIES - 1}). Close the other process or set PORT in .env.`
    );
    process.exit(1);
  }

  const server = http.createServer(app);

  server.once("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE") {
      const next = port + 1;
      console.warn(`[backend] Port ${port} is already in use — trying ${next}…`);
      listenOnPort(next, attempt + 1);
    } else {
      console.error("[backend] Server error:", err.message);
      process.exit(1);
    }
  });

  server.listen(port, () => {
    console.log(`[backend] Server running at http://localhost:${port}`);
    console.log(`[backend] API routes available at http://localhost:${port}/api`);
  });
}

listenOnPort(preferredPort, 0);
