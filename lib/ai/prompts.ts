import type { RestaurantInput, TripPlannerInput } from "@/types/travel";

export function itineraryPrompt(input: TripPlannerInput) {
  return `Generate a practical ${input.duration}-day itinerary for ${input.destination}. Budget: INR ${input.budget}. Travel style: ${input.travelStyle}. Group size: ${input.groupSize}. Return JSON with summary, confidence, days, recommendations.`;
}

export function restaurantPrompt(input: RestaurantInput) {
  return `Rank restaurants near ${input.location}. Budget for two: INR ${input.budget}. Cuisine: ${input.cuisine}. Ambience: ${input.ambience}. Preference: ${input.preference}. Analyze review sentiment, ambience, rating, price, distance, and budget stretch opportunities. Return JSON.`;
}
