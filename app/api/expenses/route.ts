import { NextResponse } from "next/server";
import { expenses, groupMembers } from "@/lib/data/mock";
import { expenseSchema } from "@/lib/validation/schemas";
import { calculateSettlements } from "@/lib/wallet/settlements";

export async function GET() {
  return NextResponse.json({
    data: expenses,
    settlements: calculateSettlements(expenses, groupMembers)
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = expenseSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid expense input", details: parsed.error.flatten() }, { status: 400 });
  }

  const nextExpenses = [
    {
      id: `expense-${Date.now()}`,
      createdAt: "Now",
      ...parsed.data
    },
    ...expenses
  ];

  return NextResponse.json({
    data: nextExpenses,
    settlements: calculateSettlements(nextExpenses, groupMembers),
    paymentReady: true
  });
}
