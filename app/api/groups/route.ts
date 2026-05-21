import { NextResponse } from "next/server";
import { expenses, groupMembers } from "@/lib/data/mock";

export async function GET() {
  return NextResponse.json({
    data: [
      {
        id: "goa-weekend",
        name: "Goa Weekend",
        destination: "Goa",
        totalBudget: 42000,
        members: groupMembers,
        expenses
      }
    ]
  });
}
