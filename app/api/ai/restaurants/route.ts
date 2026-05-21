import { NextResponse } from "next/server";
import { recommendRestaurants } from "@/lib/ai/providers";
import { restaurantSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = restaurantSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid restaurant input", details: parsed.error.flatten() }, { status: 400 });
  }

  const result = await recommendRestaurants(parsed.data);
  return NextResponse.json(result);
}
