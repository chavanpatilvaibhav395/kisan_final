import { MandiPrice, Product, Scheme, TransportContact } from "./types";

export const MOCK_MANDI_PRICES: MandiPrice[] = [
  { crop: "Wheat (Sharbati)", price: 2100, trend: "up", market: "Indore Mandi" },
  { crop: "Rice (Basmati)", price: 3500, trend: "stable", market: "Karnal Mandi" },
  { crop: "Cotton", price: 6200, trend: "down", market: "Akola Mandi" },
  { crop: "Soybean", price: 4800, trend: "up", market: "Latur Mandi" },
  { crop: "Onion", price: 1200, trend: "up", market: "Nashik Mandi" },
];

export const MOCK_SCHEMES: Scheme[] = [
  {
    id: "1",
    title: "PM Kisan Samman Nidhi",
    description: "Financial benefit of Rs. 6000/- per year is provided to the eligible farmer families.",
    eligibility: "Small and Marginal Farmers",
    benefit: "₹6000/year direct transfer"
  },
  {
    id: "2",
    title: "Pradhan Mantri Fasal Bima Yojana",
    description: "Crop insurance scheme to provide financial support to farmers suffering crop loss/damage.",
    eligibility: "All Farmers growing notified crops",
    benefit: "Insurance coverage"
  },
  {
    id: "3",
    title: "Kisan Credit Card (KCC)",
    description: "Provides adequate and timely credit support from the banking system.",
    eligibility: "Landholding farmers",
    benefit: "Low interest loans"
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "High Yield Wheat Seeds",
    category: "SEEDS",
    price: 850,
    unit: "10kg",
    sellerId: "r1",
    sellerName: "AgriMax Retail",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Vehn%C3%A4pelto_6.jpg/640px-Vehn%C3%A4pelto_6.jpg",
    description: "Disease resistant wheat seeds suitable for northern climate.",
    rating: 4.5
  },
  {
    id: "p2",
    name: "Organic NPK Fertilizer",
    category: "FERTILIZER",
    price: 450,
    unit: "1kg",
    sellerId: "r1",
    sellerName: "AgriMax Retail",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Fertilizer.JPG/640px-Fertilizer.JPG",
    description: "Balanced nutrition for all vegetable crops.",
    rating: 4.8
  },
  {
    id: "p3",
    name: "Fresh Tomatoes",
    category: "CROP",
    price: 25,
    unit: "kg",
    sellerId: "f1",
    sellerName: "Ramesh Kumar",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Tomato_je.jpg/640px-Tomato_je.jpg",
    description: "Farm fresh organic tomatoes.",
    rating: 4.2
  },
  {
    id: "p4",
    name: "Drip Irrigation Kit",
    category: "TOOLS",
    price: 12000,
    unit: "set",
    sellerId: "r2",
    sellerName: "Modern Tools",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Drip_irrigation_tape.JPG/640px-Drip_irrigation_tape.JPG",
    description: "Complete drip irrigation setup for 1 acre.",
    rating: 4.9
  }
];

export const MOCK_TRANSPORT: TransportContact[] = [
  {
    id: "t1",
    name: "Jai Kisan Transport",
    type: "TRACTOR",
    phone: "9876543210",
    rate: "₹800/hour",
    location: "Pune District"
  },
  {
    id: "t2",
    name: "Speedy Logistics",
    type: "LOADER",
    phone: "9876543211",
    rate: "₹15/km",
    location: "Nashik District"
  }
];