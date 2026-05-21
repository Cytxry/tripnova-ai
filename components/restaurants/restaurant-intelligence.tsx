"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Loader2, MapPinned, Navigation, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { formatINR } from "@/lib/utils";
import type { RestaurantRecommendation } from "@/types/travel";

const cuisines = ["Any", "Indian", "Asian", "South Indian", "Seafood", "Healthy"];
const ambiences = ["warm", "premium", "quiet", "lively", "iconic"];

function mapsUrl(restaurant: RestaurantRecommendation) {
  return `https://www.google.com/maps/dir/?api=1&destination=${restaurant.lat},${restaurant.lng}&travelmode=driving`;
}

export function RestaurantIntelligence() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<RestaurantRecommendation | null>(null);
  const [results, setResults] = useState<RestaurantRecommendation[]>([]);
  const [form, setForm] = useState({
    location: "Mumbai",
    budget: 2000,
    cuisine: "Any",
    ambience: "warm",
    preference: "balanced" as "affordable" | "balanced" | "premium"
  });

  async function runSearch() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/ai/restaurants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const json = await response.json();
      if (!response.ok) throw new Error(json.error ?? "Could not recommend restaurants");
      setResults(json.data);
      setSelected(json.data[0] ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not recommend restaurants");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    runSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stretchPick = useMemo(() => results.find((item) => item.budgetDelta && item.budgetDelta > 0), [results]);

  return (
    <div className="grid gap-6 lg:grid-cols-[.78fr_1.22fr]">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Food intelligence brief</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="block">
            <span className="text-sm font-bold text-slate-600">Location</span>
            <Input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} />
          </label>
          <label className="block">
            <span className="text-sm font-bold text-slate-600">Food budget for two</span>
            <Input type="number" value={form.budget} onChange={(event) => setForm({ ...form, budget: Number(event.target.value) })} />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-sm font-bold text-slate-600">Cuisine</span>
              <Select value={form.cuisine} onChange={(event) => setForm({ ...form, cuisine: event.target.value })}>
                {cuisines.map((cuisine) => <option key={cuisine}>{cuisine}</option>)}
              </Select>
            </label>
            <label className="block">
              <span className="text-sm font-bold text-slate-600">Ambience</span>
              <Select value={form.ambience} onChange={(event) => setForm({ ...form, ambience: event.target.value })}>
                {ambiences.map((ambience) => <option key={ambience}>{ambience}</option>)}
              </Select>
            </label>
          </div>
          <label className="block">
            <span className="text-sm font-bold text-slate-600">Preference</span>
            <Select value={form.preference} onChange={(event) => setForm({ ...form, preference: event.target.value as typeof form.preference })}>
              <option value="affordable">Affordable</option>
              <option value="balanced">Balanced</option>
              <option value="premium">Premium</option>
            </Select>
          </label>
          <Button className="w-full" onClick={runSearch} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Recommend best restaurant
          </Button>
          {stretchPick ? (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold leading-6 text-amber-900">
              If you increase your budget slightly by {formatINR(stretchPick.budgetDelta ?? 0)}, you can get a significantly better experience at {stretchPick.name}.
            </div>
          ) : null}
          {error ? <p className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p> : null}
        </CardContent>
      </Card>

      <div className="space-y-5">
        {loading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="h-80" />)}
          </div>
        ) : (
          <>
            {selected ? (
              <Card className="overflow-hidden bg-slate-950 text-white">
                <div className="grid md:grid-cols-[.92fr_1.08fr]">
                  <div className="relative min-h-64">
                    <Image src={selected.image} alt={selected.name} fill className="object-cover" />
                  </div>
                  <div className="p-6">
                    <Badge tone="emerald">AI top recommendation</Badge>
                    <h2 className="mt-4 text-3xl font-black">{selected.name}</h2>
                    <p className="mt-3 text-sm leading-6 text-white/65">{selected.explanation}</p>
                    <div className="mt-5 grid grid-cols-3 gap-3">
                      <div className="rounded-2xl bg-white/10 p-3">
                        <p className="text-2xl font-black">{selected.aiMatchScore}</p>
                        <p className="text-xs text-white/50">AI Match</p>
                      </div>
                      <div className="rounded-2xl bg-white/10 p-3">
                        <p className="text-2xl font-black">{selected.travelMinutes}m</p>
                        <p className="text-xs text-white/50">Travel</p>
                      </div>
                      <div className="rounded-2xl bg-white/10 p-3">
                        <p className="text-2xl font-black">{selected.rating}</p>
                        <p className="text-xs text-white/50">Rating</p>
                      </div>
                    </div>
                    <a
                      href={mapsUrl(selected)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-black text-slate-950 transition hover:bg-slate-100"
                    >
                      <Navigation className="h-4 w-4" />
                      Open directions
                    </a>
                  </div>
                </div>
              </Card>
            ) : null}

            <div className="grid gap-4 md:grid-cols-2">
              {results.map((restaurant, index) => (
                <motion.button
                  key={restaurant.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() => setSelected(restaurant)}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-soft transition hover:-translate-y-1 hover:shadow-premium focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <div className="relative h-48">
                    <Image src={restaurant.image} alt={restaurant.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      {restaurant.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} tone={tag.includes("stretch") ? "amber" : tag.includes("Hidden") ? "blue" : "emerald"}>{tag}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-black text-slate-950">{restaurant.name}</h3>
                        <p className="mt-1 text-sm text-slate-500">{restaurant.cuisine.join(" · ")}</p>
                      </div>
                      <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-black text-amber-700">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {restaurant.rating}
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-500">
                        <span>AI Match Score</span>
                        <span>{restaurant.aiMatchScore}/100</span>
                      </div>
                      <Progress value={restaurant.aiMatchScore} />
                    </div>
                    <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">{restaurant.explanation}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
                      <span className="inline-flex items-center gap-1"><MapPinned className="h-3.5 w-3.5" /> {restaurant.distanceKm} km</span>
                      <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {restaurant.travelMinutes} min</span>
                      <span>{formatINR(restaurant.priceForTwo)} for two</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                      <span className="text-xs font-black text-slate-500">Tap card for map preview</span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
