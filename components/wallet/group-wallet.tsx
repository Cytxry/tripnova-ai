"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Plus, ReceiptText, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { expenses as seedExpenses, groupMembers } from "@/lib/data/mock";
import { calculateSettlements } from "@/lib/wallet/settlements";
import { cn, formatINR, initials } from "@/lib/utils";
import type { Expense } from "@/types/travel";

const categories: Expense["category"][] = ["Food", "Stay", "Transit", "Activities", "Shopping"];
const SpendingChart = dynamic(() => import("@/components/wallet/spending-chart").then((mod) => mod.SpendingChart), {
  ssr: false,
  loading: () => <div className="h-64 animate-pulse rounded-2xl bg-slate-100" />
});

export function GroupWallet() {
  const [expenses, setExpenses] = useState<Expense[]>(seedExpenses);
  const [loading, setLoading] = useState(false);
  const [approvals, setApprovals] = useState<Record<string, boolean>>(
    Object.fromEntries(groupMembers.map((member) => [member.id, member.approved]))
  );
  const [form, setForm] = useState({
    title: "Coffee and snacks",
    amount: 1200,
    category: "Food" as Expense["category"],
    paidBy: "anaya",
    participants: groupMembers.map((member) => member.id)
  });

  const settlements = useMemo(() => calculateSettlements(expenses, groupMembers), [expenses]);
  const spent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budget = 42000;
  const allApproved = Object.values(approvals).every(Boolean);

  const chartData = categories
    .map((category) => ({
      name: category,
      value: expenses.filter((expense) => expense.category === category).reduce((sum, expense) => sum + expense.amount, 0)
    }))
    .filter((item) => item.value > 0);

  async function addExpense() {
    setLoading(true);
    try {
      const response = await fetch("/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const json = await response.json();
      if (response.ok) setExpenses(json.data);
    } finally {
      setLoading(false);
    }
  }

  const memberName = (id: string) => groupMembers.find((member) => member.id === id)?.name ?? id;

  return (
    <div className="grid gap-6 lg:grid-cols-[.78fr_1.22fr]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Create group expense</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="block">
              <span className="text-sm font-bold text-slate-600">Expense title</span>
              <Input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-sm font-bold text-slate-600">Amount</span>
                <Input type="number" value={form.amount} onChange={(event) => setForm({ ...form, amount: Number(event.target.value) })} />
              </label>
              <label className="block">
                <span className="text-sm font-bold text-slate-600">Category</span>
                <Select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value as Expense["category"] })}>
                  {categories.map((category) => <option key={category}>{category}</option>)}
                </Select>
              </label>
            </div>
            <label className="block">
              <span className="text-sm font-bold text-slate-600">Paid by</span>
              <Select value={form.paidBy} onChange={(event) => setForm({ ...form, paidBy: event.target.value })}>
                {groupMembers.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}
              </Select>
            </label>
            <div>
              <span className="text-sm font-bold text-slate-600">Split with</span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {groupMembers.map((member) => {
                  const checked = form.participants.includes(member.id);
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setForm({
                        ...form,
                        participants: checked
                          ? form.participants.filter((id) => id !== member.id)
                          : [...form.participants, member.id]
                      })}
                      className={cn(
                        "rounded-xl border px-3 py-2 text-left text-sm font-bold transition",
                        checked ? "border-blue-200 bg-blue-50 text-blue-700" : "border-slate-200 bg-white text-slate-600"
                      )}
                    >
                      {member.name}
                    </button>
                  );
                })}
              </div>
            </div>
            <Button className="w-full" onClick={addExpense} disabled={loading || form.participants.length === 0}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              Add expense
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Member approval</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {groupMembers.map((member) => (
              <button
                key={member.id}
                onClick={() => setApprovals({ ...approvals, [member.id]: !approvals[member.id] })}
                className="flex w-full items-center justify-between rounded-2xl bg-slate-50 p-3 text-left"
              >
                <span className="flex items-center gap-3">
                  <span className={cn("grid h-9 w-9 place-items-center rounded-full text-sm font-black text-white", member.avatarColor)}>
                    {initials(member.name)}
                  </span>
                  <span className="font-bold text-slate-950">{member.name}</span>
                </span>
                {approvals[member.id] ? <Badge tone="emerald">Approved</Badge> : <Badge tone="amber">Pending</Badge>}
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-5">
              <p className="text-sm font-bold text-slate-500">Total spent</p>
              <p className="mt-2 text-3xl font-black text-slate-950">{formatINR(spent)}</p>
              <Progress value={(spent / budget) * 100} className="mt-4" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <p className="text-sm font-bold text-slate-500">Budget left</p>
              <p className="mt-2 text-3xl font-black text-slate-950">{formatINR(Math.max(0, budget - spent))}</p>
              <p className="mt-4 text-sm font-semibold text-slate-500">Group budget {formatINR(budget)}</p>
            </CardContent>
          </Card>
          <Card className={cn(allApproved ? "bg-emerald-600 text-white" : "bg-slate-950 text-white")}>
            <CardContent className="p-5">
              <ShieldCheck className="h-6 w-6" />
              <p className="mt-4 text-sm font-bold text-white/65">Settlement status</p>
              <p className="mt-1 text-2xl font-black">{allApproved ? "Payment-ready" : "Needs approval"}</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-[.82fr_1.18fr]">
          <Card>
            <CardHeader>
              <CardTitle>Spending analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <SpendingChart data={chartData} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Optimized settlements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {settlements.map((settlement, index) => (
                <motion.div
                  key={`${settlement.from}-${settlement.to}-${settlement.amount}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-2xl bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-black text-slate-950">
                        {memberName(settlement.from)} pays {memberName(settlement.to)}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">Minimized transaction · UPI-ready metadata</p>
                    </div>
                    <p className="font-black text-slate-950">{formatINR(settlement.amount)}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-sm font-bold">
                    {allApproved ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <ReceiptText className="h-4 w-4 text-amber-600" />}
                    <span className={allApproved ? "text-emerald-700" : "text-amber-700"}>
                      {allApproved ? "Approved by all members" : "Waiting for member approvals"}
                    </span>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Expense timeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {expenses.map((expense) => (
              <div key={expense.id} className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                <div>
                  <p className="font-black text-slate-950">{expense.title}</p>
                  <p className="text-sm text-slate-500">{expense.category} · paid by {memberName(expense.paidBy)} · {expense.createdAt}</p>
                </div>
                <p className="font-black text-slate-950">{formatINR(expense.amount)}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
