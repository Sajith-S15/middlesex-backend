import { getMatchInsightsPlaceholder } from "./openaiService";

export function getAnalyticsHealth(): { message: string } {
  return { message: "Analytics service placeholder" };
}

export function getAnalyticsSample(): { message: string } {
  return getMatchInsightsPlaceholder();
}
