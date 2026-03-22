"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
function parsePort() {
    const raw = process.env.PORT;
    const n = raw ? Number.parseInt(raw, 10) : NaN;
    if (Number.isFinite(n) && n > 0 && n < 65536)
        return n;
    return 4000;
}
exports.env = {
    port: parsePort(),
    nodeEnv: process.env.NODE_ENV ?? "development",
    openaiApiKey: process.env.OPENAI_API_KEY ?? "",
};
