"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllPlayers = getAllPlayers;
exports.getPlayerById = getPlayerById;
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const dataPath = path_1.default.join(process.cwd(), "src", "data", "players.mock.json");
function loadPlayers() {
    const raw = fs_1.default.readFileSync(dataPath, "utf-8");
    return JSON.parse(raw);
}
function getAllPlayers() {
    return loadPlayers();
}
function getPlayerById(id) {
    const players = loadPlayers();
    return players.find((p) => p.id === id);
}
