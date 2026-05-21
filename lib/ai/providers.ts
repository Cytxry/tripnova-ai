import { fallbackItinerary, fallbackRestaurantRecommendations } from "@/lib/ai/fallback";
import { itineraryPrompt, restaurantPrompt } from "@/lib/ai/prompts";
import type { ItineraryResult, RestaurantInput, RestaurantRecommendation, TripPlannerInput } from "@/types/travel";

type AIJsonResponse<T> = { data: T; provider: "openai" | "gemini" | "fallback" };

async function callOpenAI<T>(prompt: string): Promise<T | null> {
  if (!process.env.OPENAI_API_KEY) return null;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "You are TripNova AI. Return strict JSON only." },
        { role: "user", content: prompt }
      ]
    })
  });

  if (!response.ok) return null;
  const json = await response.json();
  const content = json.choices?.[0]?.message?.content;
  if (!content) return null;
  return JSON.parse(content) as T;
}

async function callGemini<T>(prompt: string): Promise<T | null> {
  if (!process.env.GEMINI_API_KEY) return null;

  const model = process.env.GEMINI_MODEL ?? "gemini-1.5-flash";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${prompt}\nReturn valid JSON only.` }] }]
      })
    }
  );

  if (!response.ok) return null;
  const json = await response.json();
  const content = json.candidates?.[0]?.content?.parts?.[0]?.text?.replace(/```json|```/g, "");
  if (!content) return null;
  return JSON.parse(content) as T;
}

export async function generateItinerary(input: TripPlannerInput): Promise<AIJsonResponse<ItineraryResult>> {
  const prompt = itineraryPrompt(input);
  const ai = await callOpenAI<ItineraryResult>(prompt).catch(() => null);
  if (ai) return { data: ai, provider: "openai" };
  const gemini = await callGemini<ItineraryResult>(prompt).catch(() => null);
  if (gemini) return { data: gemini, provider: "gemini" };
  return { data: fallbackItinerary(input), provider: "fallback" };
}

export async function recommendRestaurants(input: RestaurantInput): Promise<AIJsonResponse<RestaurantRecommendation[]>> {
  const prompt = restaurantPrompt(input);
  const ai = await callOpenAI<RestaurantRecommendation[]>(prompt).catch(() => null);
  if (ai) return { data: ai, provider: "openai" };
  const gemini = await callGemini<RestaurantRecommendation[]>(prompt).catch(() => null);
  if (gemini) return { data: gemini, provider: "gemini" };
  return { data: fallbackRestaurantRecommendations(input), provider: "fallback" };
}
