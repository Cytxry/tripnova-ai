import type { ItineraryResult, TripPlannerInput } from "@/types/travel";
import { postJson } from "@/services/api";

export function generateTrip(input: TripPlannerInput) {
  return postJson<TripPlannerInput, { data: ItineraryResult; provider: string }>("/api/ai/itinerary", input);
}
