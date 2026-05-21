"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatINR } from "@/lib/utils";
import type { ItineraryResult, TravelStyle } from "@/types/travel";

const styles: TravelStyle[] = ["student budget", "foodie", "luxury", "solo", "adventure", "family"];

export function TripPlanner() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ItineraryResult | null>(null);
  const [form, setForm] = useState({
    destination: "Goa",
    budget: 42000,
    duration: 3,
    travelStyle: "foodie" as TravelStyle,
    groupSize: 4
  });

  async function submit() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/ai/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const json = await response.json();
      if (!response.ok) throw new Error(json.error ?? "Could not generate itinerary");
      setResult(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate itinerary");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[.78fr_1.22fr]">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Trip brief</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="block">
            <span className="text-sm font-bold text-slate-600">Destination</span>
            <Input value={form.destination} onChange={(event) => setForm({ ...form, destination: event.target.value })} />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-sm font-bold text-slate-600">Budget</span>
              <Input type="number" value={form.budget} onChange={(event) => setForm({ ...form, budget: Number(event.target.value) })} />
            </label>
            <label className="block">
              <span className="text-sm font-bold text-slate-600">Days</span>
              <Input type="number" value={form.duration} onChange={(event) => setForm({ ...form, duration: Number(event.target.value) })} />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-sm font-bold text-slate-600">Style</span>
              <Select value={form.travelStyle} onChange={(event) => setForm({ ...form, travelStyle: event.target.value as TravelStyle })}>
                {styles.map((style) => <option key={style}>{style}</option>)}
              </Select>
            </label>
            <label className="block">
              <span className="text-sm font-bold text-slate-600">Group</span>
              <Input type="number" value={form.groupSize} onChange={(event) => setForm({ ...form, groupSize: Number(event.target.value) })} />
            </label>
          </div>
          <Button className="w-full" onClick={submit} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Generate smart itinerary
          </Button>
          {error ? <p className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p> : null}
        </CardContent>
      </Card>

      <div className="space-y-4">
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-32" />
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
          </div>
        ) : result ? (
          <>
            <Card className="mesh-card">
              <CardContent className="p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <Badge tone="emerald">{result.confidence}% AI confidence</Badge>
                    <h2 className="mt-3 text-2xl font-black text-slate-950">{result.destination} itinerary</h2>
                    <p className="mt-2 max-w-2xl text-slate-600">{result.summary}</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 text-right shadow-soft">
                    <p className="text-sm font-bold text-slate-500">Total budget</p>
                    <p className="text-2xl font-black text-slate-950">{formatINR(result.totalBudget)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {result.days.map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                <Card>
                  <CardContent className="p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <Badge tone="blue">Day {day.day}</Badge>
                        <h3 className="mt-3 text-xl font-black text-slate-950">{day.title}</h3>
                        <p className="mt-1 text-sm font-semibold text-slate-500">{day.focus}</p>
                      </div>
                      <p className="rounded-xl bg-slate-50 px-3 py-2 text-sm font-black text-slate-950">{formatINR(day.estimatedSpend)}</p>
                    </div>
                    <div className="mt-5 grid gap-3 md:grid-cols-3">
                      {[day.morning, day.afternoon, day.evening].map((slot, slotIndex) => (
                        <div key={slot} className="rounded-2xl bg-slate-50 p-4">
                          <p className="text-xs font-black uppercase tracking-wide text-slate-400">{["Morning", "Afternoon", "Evening"][slotIndex]}</p>
                          <p className="mt-2 text-sm leading-6 text-slate-700">{slot}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {day.nearby.map((nearby) => (
                        <Badge key={nearby} tone="slate"><MapPin className="mr-1 h-3 w-3" />{nearby}</Badge>
                      ))}
                    </div>
                    <p className="mt-4 rounded-2xl bg-blue-50 p-4 text-sm font-medium leading-6 text-blue-900">{day.reasoning}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </>
        ) : (
          <Card className="grid min-h-[480px] place-items-center border-dashed bg-white/70">
            <div className="max-w-sm text-center">
              <Sparkles className="mx-auto h-10 w-10 text-blue-600" />
              <h2 className="mt-4 text-2xl font-black text-slate-950">Ready when you are</h2>
              <p className="mt-2 text-slate-600">Generate a practical route with budget, attraction, food, and timing intelligence.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
