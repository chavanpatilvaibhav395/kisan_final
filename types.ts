export enum UserRole {
  FARMER = 'FARMER',
  RETAILER = 'RETAILER',
  CONSUMER = 'CONSUMER',
  GUEST = 'GUEST'
}

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  location: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'SEEDS' | 'FERTILIZER' | 'TOOLS' | 'CROP' | 'MACHINERY';
  price: number;
  unit: string;
  sellerId: string;
  sellerName: string;
  image: string;
  description: string;
  rating?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai' | 'system';
  text: string;
  timestamp: number;
  isError?: boolean;
}

export interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  location: string;
}

export interface MandiPrice {
  crop: string;
  price: number;
  trend: 'up' | 'down' | 'stable';
  market: string;
}

export interface Scheme {
  id: string;
  title: string;
  description: string;
  eligibility: string;
  benefit: string;
}

export interface TransportContact {
  id: string;
  name: string;
  type: 'TRACTOR' | 'LOADER' | 'TRUCK';
  phone: string;
  rate: string;
  location: string;
}