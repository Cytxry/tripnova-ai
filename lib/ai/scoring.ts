import type { Restaurant, RestaurantInput, RestaurantRecommendation } from "@/types/travel";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function scoreRestaurant(restaurant: Restaurant, input: RestaurantInput): RestaurantRecommendation {
  const cuisineMatch =
    input.cuisine === "Any" ||
    restaurant.cuisine.some((cuisine) => cuisine.toLowerCase().includes(input.cuisine.toLowerCase()))
      ? 18
      : 8;
  const ambienceMatch = restaurant.ambience.toLowerCase().includes(input.ambience.toLowerCase()) ? 16 : 9;
  const ratingScore = clamp((restaurant.rating - 3.8) * 18, 7, 18);
  const sentimentScore = clamp(restaurant.reviewSignals.length * 6 + restaurant.popularity / 12, 10, 22);
  const budgetRatio = restaurant.priceForTwo / input.budget;
  const budgetFit = budgetRatio <= 1 ? 18 : budgetRatio <= 1.2 ? 13 : budgetRatio <= 1.45 ? 6 : 1;
  const distanceScore = clamp(12 - restaurant.distanceKm * 1.4, 2, 12);
  const preferenceBoost =
    input.preference === "premium" && restaurant.priceForTwo > input.budget ? 5 :
    input.preference === "affordable" && restaurant.priceForTwo <= input.budget ? 5 : 2;

  const aiMatchScore = Math.round(
    clamp(cuisineMatch + ambienceMatch + ratingScore + sentimentScore + budgetFit + distanceScore + preferenceBoost, 0, 100)
  );

  const tags = [
    aiMatchScore >= 86 ? "Best value" : "",
    restaurant.rating >= 4.55 && restaurant.reviewCount < 3500 ? "Hidden gem" : "",
    restaurant.priceForTwo > input.budget && restaurant.priceForTwo <= input.budget * 1.2 ? "Worth stretching budget" : ""
  ].filter(Boolean);

  const budgetDelta = restaurant.priceForTwo > input.budget ? restaurant.priceForTwo - input.budget : undefined;
  const explanation =
    `${restaurant.name} fits because its ${restaurant.rating} rating, ${restaurant.ambience} ambience, and review signals around ${restaurant.reviewSignals.join(", ")} align strongly with your ${input.preference} preference. ` +
    (budgetDelta
      ? `It is ${new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(budgetDelta)} above budget, but the experience quality is meaningfully stronger.`
      : `It stays inside your budget while keeping food quality, distance, and value balanced.`);

  return { ...restaurant, aiMatchScore, tags, explanation, budgetDelta };
}
