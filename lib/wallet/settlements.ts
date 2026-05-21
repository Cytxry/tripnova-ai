import type { Expense, GroupMember, Settlement } from "@/types/travel";

export function calculateSettlements(expenses: Expense[], members: GroupMember[]): Settlement[] {
  const balances = new Map<string, number>();
  members.forEach((member) => balances.set(member.id, 0));

  expenses.forEach((expense) => {
    const split = expense.amount / expense.participants.length;
    balances.set(expense.paidBy, (balances.get(expense.paidBy) ?? 0) + expense.amount);
    expense.participants.forEach((participant) => {
      balances.set(participant, (balances.get(participant) ?? 0) - split);
    });
  });

  const debtors = [...balances.entries()]
    .filter(([, amount]) => amount < -1)
    .map(([id, amount]) => ({ id, amount: Math.abs(amount) }))
    .sort((a, b) => b.amount - a.amount);
  const creditors = [...balances.entries()]
    .filter(([, amount]) => amount > 1)
    .map(([id, amount]) => ({ id, amount }))
    .sort((a, b) => b.amount - a.amount);

  const settlements: Settlement[] = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const amount = Math.min(debtors[i].amount, creditors[j].amount);
    settlements.push({
      from: debtors[i].id,
      to: creditors[j].id,
      amount: Math.round(amount),
      status: "pending_approval"
    });
    debtors[i].amount -= amount;
    creditors[j].amount -= amount;
    if (debtors[i].amount <= 1) i++;
    if (creditors[j].amount <= 1) j++;
  }

  return settlements;
}
