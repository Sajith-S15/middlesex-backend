"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const healthRouter_1 = __importDefault(require("./healthRouter"));
const matchesRouter_1 = __importDefault(require("./matchesRouter"));
const playersRouter_1 = __importDefault(require("./playersRouter"));
const analyticsRouter_1 = __importDefault(require("./analyticsRouter"));
const router = (0, express_1.Router)();
router.use("/health", healthRouter_1.default);
router.use("/matches", matchesRouter_1.default);
router.use("/players", playersRouter_1.default);
router.use("/analytics", analyticsRouter_1.default);
exports.default = router;
