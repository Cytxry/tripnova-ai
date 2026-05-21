import { NextResponse } from "next/server";
import { generateItinerary } from "@/lib/ai/providers";
import { tripPlannerSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = tripPlannerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid itinerary input", details: parsed.error.flatten() }, { status: 400 });
  }

  const result = await generateItinerary(parsed.data);
  return NextResponse.json(result);
}
