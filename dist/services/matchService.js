"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllMatches = getAllMatches;
exports.getMatchById = getMatchById;
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const dataPath = path_1.default.join(process.cwd(), "src", "data", "matches.mock.json");
function loadMatches() {
    const raw = fs_1.default.readFileSync(dataPath, "utf-8");
    return JSON.parse(raw);
}
function getAllMatches() {
    return loadMatches();
}
function getMatchById(id) {
    const matches = loadMatches();
    return matches.find((m) => m.id === id);
}
