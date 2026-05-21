import { NextResponse } from "next/server";
import { expenses, groupMembers } from "@/lib/data/mock";
import { calculateSettlements } from "@/lib/wallet/settlements";

export async function GET() {
  const allApproved = groupMembers.every((member) => member.approved);
  return NextResponse.json({
    data: calculateSettlements(expenses, groupMembers).map((settlement) => ({
      ...settlement,
      status: allApproved ? "approved" : "pending_approval"
    })),
    approvals: groupMembers.map(({ id, name, approved }) => ({ id, name, approved })),
    paymentReady: allApproved
  });
}
