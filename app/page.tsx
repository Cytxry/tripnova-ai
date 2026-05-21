"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeIndianRupee, MapPinned, ReceiptText, Sparkles, Star } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const features = [
  {
    title: "AI travel planner",
    copy: "Budget-aware day plans with timings, routes, food breaks, and practical buffers.",
    icon: Sparkles
  },
  {
    title: "Restaurant intelligence",
    copy: "Find the best meal for your budget, ambience, cuisine, distance, and review signals.",
    icon: MapPinned
  },
  {
    title: "Group wallet",
    copy: "Split expenses, minimize settlements, and require approvals before closing balances.",
    icon: ReceiptText
  }
];

export default function LandingPage() {
  return (
    <AppShell>
      <main>
        <section className="relative overflow-hidden px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.03fr_.97fr]">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Badge tone="emerald">AI-powered travel OS</Badge>
              <h1 className="mt-5 max-w-4xl text-5xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                Plan smarter trips. Eat better. Split cleanly.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                TripNova combines itinerary intelligence, restaurant decisioning, maps, and group budgets into one premium travel workspace.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg">
                  <Link href="/dashboard">
                    Open dashboard <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Link
                  href="/restaurants"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-7 text-base font-semibold text-slate-950 transition hover:bg-slate-50"
                >
                  Try food AI
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="relative"
            >
              <div className="mesh-card overflow-hidden rounded-[2rem] border border-white/80 p-4 shadow-premium">
                <div className="rounded-[1.5rem] bg-slate-950 p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/60">Mumbai weekend</p>
                      <h2 className="text-2xl font-black">AI route locked</h2>
                    </div>
                    <span className="rounded-full bg-emerald-400 px-3 py-1 text-xs font-black text-slate-950">92% fit</span>
                  </div>
                  <div className="mt-5 grid gap-3">
                    {["Cafe Madras breakfast", "Heritage art walk", "Burma Burma dinner"].map((item, index) => (
                      <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/8 p-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-slate-950 font-black">{index + 1}</div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-bold">{item}</p>
                          <p className="text-sm text-white/55">Low transit, high value, group-friendly</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Card className="border-white/80 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-500">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> Best food match
                    </div>
                    <p className="mt-3 text-2xl font-black">Burma Burma</p>
                    <p className="mt-1 text-sm text-slate-500">₹300 stretch unlocks better ambience.</p>
                  </Card>
                  <Card className="border-white/80 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-500">
                      <BadgeIndianRupee className="h-4 w-4 text-emerald-600" /> Budget health
                    </div>
                    <p className="mt-3 text-2xl font-black">74%</p>
                    <Progress value={74} className="mt-3" />
                  </Card>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-4 pb-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-950 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-black text-slate-950">{feature.title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{feature.copy}</p>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
