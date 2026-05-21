import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/shared/page-header";
import { RestaurantIntelligence } from "@/components/restaurants/restaurant-intelligence";

export default function RestaurantsPage() {
  return (
    <AppShell>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="AI food intelligence"
          title="Choose the restaurant your budget deserves"
          description="TripNova compares ratings, reviews, ambience, price, distance, popularity, and budget stretch opportunities before recommending where to eat."
        />
        <div className="mt-10">
          <RestaurantIntelligence />
        </div>
      </main>
    </AppShell>
  );
}
