import { create } from "zustand";

export interface Place {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  city: string;
  country: string;
  isFavorite?: boolean;
}

export interface TripPlan {
  id: string;
  name: string;
  departureCity: string;
  destinations: string[];
  startDate?: string;
  endDate?: string;
  budget?: number;
  places: Place[];
  createdAt: string;
}

interface PlanState {
  currentPlan: Partial<TripPlan> | null;
  savedPlans: TripPlan[];
  savedPlaces: Place[];

  // Current plan actions
  setCurrentPlan: (plan: Partial<TripPlan> | null) => void;
  updateCurrentPlan: (updates: Partial<TripPlan>) => void;
  clearCurrentPlan: () => void;

  // Saved plans actions
  savePlan: (plan: TripPlan) => void;
  removePlan: (planId: string) => void;

  // Saved places actions
  savePlace: (place: Place) => void;
  removePlace: (placeId: string) => void;
  toggleFavorite: (placeId: string) => void;
}

export const usePlanStore = create<PlanState>((set) => ({
  currentPlan: null,
  savedPlans: [],
  savedPlaces: [],

  setCurrentPlan: (plan) => set({ currentPlan: plan }),

  updateCurrentPlan: (updates) =>
    set((state) => ({
      currentPlan: state.currentPlan
        ? { ...state.currentPlan, ...updates }
        : updates,
    })),

  clearCurrentPlan: () => set({ currentPlan: null }),

  savePlan: (plan) =>
    set((state) => ({
      savedPlans: [...state.savedPlans, plan],
    })),

  removePlan: (planId) =>
    set((state) => ({
      savedPlans: state.savedPlans.filter((p) => p.id !== planId),
    })),

  savePlace: (place) =>
    set((state) => ({
      savedPlaces: [...state.savedPlaces, place],
    })),

  removePlace: (placeId) =>
    set((state) => ({
      savedPlaces: state.savedPlaces.filter((p) => p.id !== placeId),
    })),

  toggleFavorite: (placeId) =>
    set((state) => ({
      savedPlaces: state.savedPlaces.map((p) =>
        p.id === placeId ? { ...p, isFavorite: !p.isFavorite } : p,
      ),
    })),
}));
