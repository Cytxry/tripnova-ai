import type { RestaurantInput, RestaurantRecommendation } from "@/types/travel";
import { postJson } from "@/services/api";

export function getRestaurantRecommendations(input: RestaurantInput) {
  return postJson<RestaurantInput, { data: RestaurantRecommendation[]; provider: string }>("/api/ai/restaurants", input);
}
