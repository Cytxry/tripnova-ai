import { restaurants } from "@/lib/data/mock";
import { scoreRestaurant } from "@/lib/ai/scoring";
import type { ItineraryResult, RestaurantInput, RestaurantRecommendation, TripPlannerInput } from "@/types/travel";

const attractionBank = ["old town walk", "local food market", "waterfront sunset", "museum district", "design cafe lane", "night bazaar"];

export function fallbackItinerary(input: TripPlannerInput): ItineraryResult {
  const perDay = Math.round(input.budget / Math.max(input.duration, 1));
  const days = Array.from({ length: input.duration }).map((_, index) => {
    const day = index + 1;
    const nearby = attractionBank.slice(index % attractionBank.length).concat(attractionBank).slice(0, 3);
    return {
      day,
      title: day === 1 ? "Arrival, local rhythm, and easy wins" : `Curated ${input.travelStyle} route`,
      focus: day === input.duration ? "slow finish and signature meal" : `${input.travelStyle} discovery`,
      estimatedSpend: Math.round(perDay * (day === 1 ? 0.82 : day === input.duration ? 1.08 : 1)),
      morning: `Start with a high-rated neighborhood breakfast in ${input.destination}, then visit a landmark before crowds build.`,
      afternoon: `Use a compact attraction cluster to reduce cab spend and keep the group moving comfortably.`,
      evening: `Reserve dinner near the stay area and leave a buffer for dessert, shopping, or a short walk.`,
      nearby,
      reasoning: `This day keeps travel time low and protects your ${new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(input.budget)} budget while matching a ${input.travelStyle} pace.`
    };
  });

  return {
    destination: input.destination,
    totalBudget: input.budget,
    confidence: 88,
    summary: `A practical ${input.duration}-day ${input.travelStyle} plan for ${input.groupSize} traveler${input.groupSize > 1 ? "s" : ""}, tuned for low transit friction and strong food moments.`,
    days,
    recommendations: [
      "Keep one premium meal and two flexible cafe stops instead of overbooking restaurants.",
      "Cluster attractions by neighborhood to save 12-18% on local transport.",
      "Hold 10% of the budget for weather changes, tips, and spontaneous local finds."
    ]
  };
}

export function fallbackRestaurantRecommendations(input: RestaurantInput): RestaurantRecommendation[] {
  const ranked = restaurants
    .map((restaurant) => scoreRestaurant(restaurant, input))
    .sort((a, b) => b.aiMatchScore - a.aiMatchScore);

  const bestOverBudget = ranked.find((restaurant) => restaurant.budgetDelta && restaurant.budgetDelta <= input.budget * 0.2);
  if (bestOverBudget && !bestOverBudget.tags.includes("Worth stretching budget")) {
    bestOverBudget.tags.push("Worth stretching budget");
  }

  return ranked;
}
