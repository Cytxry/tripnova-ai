import type { Expense, Settlement } from "@/types/travel";
import { postJson } from "@/services/api";

export function addExpense(input: Omit<Expense, "id" | "createdAt">) {
  return postJson<typeof input, { data: Expense[]; settlements: Settlement[]; paymentReady: boolean }>("/api/expenses", input);
}
