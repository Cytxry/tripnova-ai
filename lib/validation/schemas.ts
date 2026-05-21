import { z } from "zod";

export const tripPlannerSchema = z.object({
  destination: z.string().min(2).max(80),
  budget: z.coerce.number().min(1000).max(10000000),
  duration: z.coerce.number().int().min(1).max(21),
  travelStyle: z.enum(["luxury", "student budget", "foodie", "solo", "adventure", "family"]),
  groupSize: z.coerce.number().int().min(1).max(30)
});

export const restaurantSchema = z.object({
  location: z.string().min(2).max(80),
  budget: z.coerce.number().min(200).max(200000),
  cuisine: z.string().min(2).max(40),
  ambience: z.string().min(2).max(40),
  preference: z.enum(["affordable", "balanced", "premium"])
});

export const expenseSchema = z.object({
  title: z.string().min(2).max(80),
  amount: z.coerce.number().min(1).max(10000000),
  category: z.enum(["Food", "Stay", "Transit", "Activities", "Shopping"]),
  paidBy: z.string().min(1),
  participants: z.array(z.string()).min(1)
});
