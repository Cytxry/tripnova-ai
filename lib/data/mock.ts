import type { Expense, GroupMember, Restaurant } from "@/types/travel";

export const restaurants: Restaurant[] = [
  {
    id: "masala-library",
    name: "Masala Library",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    cuisine: ["Indian", "Fine dining"],
    ambience: "polished, cinematic, premium",
    rating: 4.7,
    reviewCount: 4200,
    priceForTwo: 3200,
    distanceKm: 2.4,
    travelMinutes: 12,
    lat: 19.0688,
    lng: 72.8691,
    reviewSignals: ["inventive plating", "excellent service", "occasion-worthy"],
    popularity: 94
  },
  {
    id: "burma-burma",
    name: "Burma Burma",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    cuisine: ["Asian", "Vegetarian"],
    ambience: "warm, elegant, group-friendly",
    rating: 4.6,
    reviewCount: 6100,
    priceForTwo: 2200,
    distanceKm: 1.8,
    travelMinutes: 9,
    lat: 19.0722,
    lng: 72.8777,
    reviewSignals: ["consistent food", "calm ambience", "strong desserts"],
    popularity: 90
  },
  {
    id: "the-bombay-canteen",
    name: "The Bombay Canteen",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
    cuisine: ["Indian", "Modern"],
    ambience: "lively, design-forward, social",
    rating: 4.5,
    reviewCount: 8700,
    priceForTwo: 2600,
    distanceKm: 3.3,
    travelMinutes: 17,
    lat: 19.003,
    lng: 72.8277,
    reviewSignals: ["creative menu", "energetic vibe", "great cocktails"],
    popularity: 96
  },
  {
    id: "cafe-madras",
    name: "Cafe Madras",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80",
    cuisine: ["South Indian", "Breakfast"],
    ambience: "iconic, busy, no-frills",
    rating: 4.6,
    reviewCount: 11800,
    priceForTwo: 600,
    distanceKm: 4.1,
    travelMinutes: 19,
    lat: 19.027,
    lng: 72.855,
    reviewSignals: ["legendary dosas", "fast service", "high value"],
    popularity: 97
  },
  {
    id: "sequel-bistro",
    name: "Sequel Bistro",
    image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=80",
    cuisine: ["Healthy", "Cafe"],
    ambience: "quiet, premium, work-friendly",
    rating: 4.4,
    reviewCount: 2400,
    priceForTwo: 1800,
    distanceKm: 1.2,
    travelMinutes: 7,
    lat: 19.0639,
    lng: 72.8358,
    reviewSignals: ["fresh ingredients", "calm interiors", "premium cafe"],
    popularity: 78
  },
  {
    id: "bastian",
    name: "Bastian",
    image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1200&q=80",
    cuisine: ["Seafood", "Global"],
    ambience: "luxury, stylish, celebratory",
    rating: 4.5,
    reviewCount: 9500,
    priceForTwo: 4200,
    distanceKm: 5.5,
    travelMinutes: 24,
    lat: 19.0607,
    lng: 72.8295,
    reviewSignals: ["excellent seafood", "premium crowd", "desserts loved"],
    popularity: 93
  }
];

export const groupMembers: GroupMember[] = [
  { id: "anaya", name: "Anaya", avatarColor: "bg-blue-600", approved: true },
  { id: "rohan", name: "Rohan", avatarColor: "bg-emerald-600", approved: false },
  { id: "meera", name: "Meera", avatarColor: "bg-fuchsia-600", approved: true },
  { id: "kabir", name: "Kabir", avatarColor: "bg-amber-500", approved: false }
];

export const expenses: Expense[] = [
  {
    id: "e1",
    title: "Boutique stay advance",
    amount: 18400,
    category: "Stay",
    paidBy: "anaya",
    participants: ["anaya", "rohan", "meera", "kabir"],
    createdAt: "Today"
  },
  {
    id: "e2",
    title: "Dinner at Burma Burma",
    amount: 5200,
    category: "Food",
    paidBy: "rohan",
    participants: ["anaya", "rohan", "meera", "kabir"],
    createdAt: "Yesterday"
  },
  {
    id: "e3",
    title: "Airport cabs",
    amount: 2400,
    category: "Transit",
    paidBy: "meera",
    participants: ["anaya", "rohan", "meera", "kabir"],
    createdAt: "Yesterday"
  },
  {
    id: "e4",
    title: "Heritage walk",
    amount: 3600,
    category: "Activities",
    paidBy: "kabir",
    participants: ["anaya", "rohan", "meera"],
    createdAt: "Mon"
  }
];
