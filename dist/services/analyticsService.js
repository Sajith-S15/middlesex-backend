"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalyticsHealth = getAnalyticsHealth;
exports.getAnalyticsSample = getAnalyticsSample;
const openaiService_1 = require("./openaiService");
function getAnalyticsHealth() {
    return { message: "Analytics service placeholder" };
}
function getAnalyticsSample() {
    return (0, openaiService_1.getMatchInsightsPlaceholder)();
}
