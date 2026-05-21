export type TravelStyle = "luxury" | "student budget" | "foodie" | "solo" | "adventure" | "family";

export type TripPlannerInput = {
  destination: string;
  budget: number;
  duration: number;
  travelStyle: TravelStyle;
  groupSize: number;
};

export type ItineraryDay = {
  day: number;
  title: string;
  focus: string;
  estimatedSpend: number;
  morning: string;
  afternoon: string;
  evening: string;
  nearby: string[];
  reasoning: string;
};

export type ItineraryResult = {
  destination: string;
  totalBudget: number;
  confidence: number;
  summary: string;
  days: ItineraryDay[];
  recommendations: string[];
};

export type RestaurantInput = {
  location: string;
  budget: number;
  cuisine: string;
  ambience: string;
  preference: "affordable" | "balanced" | "premium";
};

export type Restaurant = {
  id: string;
  name: string;
  image: string;
  cuisine: string[];
  ambience: string;
  rating: number;
  reviewCount: number;
  priceForTwo: number;
  distanceKm: number;
  travelMinutes: number;
  lat: number;
  lng: number;
  reviewSignals: string[];
  popularity: number;
};

export type RestaurantRecommendation = Restaurant & {
  aiMatchScore: number;
  tags: string[];
  explanation: string;
  budgetDelta?: number;
};

export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: "Food" | "Stay" | "Transit" | "Activities" | "Shopping";
  paidBy: string;
  participants: string[];
  createdAt: string;
};

export type GroupMember = {
  id: string;
  name: string;
  avatarColor: string;
  approved: boolean;
};

export type Settlement = {
  from: string;
  to: string;
  amount: number;
  status: "pending_approval" | "approved";
};
