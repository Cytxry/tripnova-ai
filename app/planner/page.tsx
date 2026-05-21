import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { TripPlanner } from "@/components/planner/trip-planner";

export default function PlannerPage() {
  return (
    <AppShell>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="AI smart planner"
          title="Build a real trip plan in seconds"
          description="Enter destination, budget, duration, travel style, and group size. TripNova returns an API-ready itinerary with spend estimates and local reasoning."
        />
        <div className="mt-10">
          <TripPlanner />
        </div>
      </main>
    </AppShell>
  );
}
