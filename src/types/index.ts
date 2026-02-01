/**
 * Common types for Travel Planner app
 */

// Re-export types from stores
export type { Place, TripPlan } from "@/src/stores/planStore";

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

// City types
export interface City {
  id: string;
  name: string;
  country: string;
  imageUrl?: string;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Navigation types
export type RootStackParamList = {
  "(auth)": undefined;
  "(tabs)": undefined;
  plan: { id?: string };
  modal: undefined;
};
