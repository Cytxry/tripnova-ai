import Link from "next/link";
import { ArrowUpRight, MapPinned, ReceiptText, Route, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { restaurants, expenses } from "@/lib/data/mock";
import { formatINR } from "@/lib/utils";

const quickLinks = [
  { href: "/planner", label: "Generate itinerary", icon: Route, color: "bg-blue-600" },
  { href: "/restaurants", label: "Find best restaurant", icon: MapPinned, color: "bg-emerald-600" },
  { href: "/wallet", label: "Settle group spend", icon: ReceiptText, color: "bg-slate-950" }
];

export default function DashboardPage() {
  const spend = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budget = 42000;
  const topRestaurant = restaurants[1];

  return (
    <AppShell>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <Badge tone="blue">Smart overview</Badge>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Your trip command center</h1>
            <p className="mt-2 max-w-2xl text-slate-600">
              Plan the route, pick the right food experience, and keep the group budget honest.
            </p>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/80 px-4 py-3 shadow-soft backdrop-blur">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">AI readiness</p>
            <p className="text-lg font-black text-slate-950">OpenAI + Gemini fallback enabled</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-premium">
                <div className="flex items-center justify-between">
                  <div className={`grid h-12 w-12 place-items-center rounded-xl text-white ${item.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-slate-400 transition group-hover:text-slate-950" />
                </div>
                <h2 className="mt-5 text-xl font-black text-slate-950">{item.label}</h2>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>Weekend Goa plan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-3">
                {["Beach arrival", "Cafe + fort loop", "Market and sunset"].map((item, index) => (
                  <div key={item} className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-bold text-blue-600">Day {index + 1}</p>
                    <p className="mt-2 font-black text-slate-950">{item}</p>
                    <p className="mt-2 text-sm text-slate-500">Low cab time · strong food options</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Budget health</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm text-slate-500">Spent</p>
                  <p className="text-3xl font-black text-slate-950">{formatINR(spend)}</p>
                </div>
                <Badge tone="emerald">{Math.round((spend / budget) * 100)}% used</Badge>
              </div>
              <Progress value={(spend / budget) * 100} className="mt-5" />
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <Card className="bg-slate-950 text-white">
            <CardHeader>
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                <Sparkles className="h-4 w-4" /> AI food pick
              </div>
              <CardTitle className="text-white">{topRestaurant.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-white/65">{topRestaurant.ambience}</p>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-xl font-black">{topRestaurant.rating}</p>
                  <p className="text-xs text-white/50">Rating</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-xl font-black">{topRestaurant.travelMinutes}m</p>
                  <p className="text-xs text-white/50">Travel</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-xl font-black">91</p>
                  <p className="text-xs text-white/50">AI score</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent expenses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {expenses.slice(0, 3).map((expense) => (
                <div key={expense.id} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                  <div>
                    <p className="font-bold text-slate-950">{expense.title}</p>
                    <p className="text-sm text-slate-500">{expense.category} · {expense.createdAt}</p>
                  </div>
                  <p className="font-black text-slate-950">{formatINR(expense.amount)}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </main>
    </AppShell>
  );
}
