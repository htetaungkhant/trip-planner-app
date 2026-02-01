import type { Place, TripPlan } from "@/src/stores/planStore";

// Types (imported from stores for consistency)

const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || "https://api.example.com";

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
}

/**
 * Base API service for making HTTP requests
 */
class ApiService {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  setToken(token: string | null) {
    this.token = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestOptions = {},
  ): Promise<T> {
    const { method = "GET", body, headers = {} } = options;

    const config: RequestInit = {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}),
        ...headers,
      },
    };

    if (body) {
      config.body = JSON.stringify(body);
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, config);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  get<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: "GET" });
  }

  post<T>(endpoint: string, body: unknown) {
    return this.request<T>(endpoint, { method: "POST", body });
  }

  put<T>(endpoint: string, body: unknown) {
    return this.request<T>(endpoint, { method: "PUT", body });
  }

  delete<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: "DELETE" });
  }
}

export const api = new ApiService(API_BASE_URL);

// Specific API endpoints
export const placesApi = {
  getAll: () => api.get<Place[]>("/places"),
  getById: (id: string) => api.get<Place>(`/places/${id}`),
  search: (query: string) => api.get<Place[]>(`/places/search?q=${query}`),
};

export const plansApi = {
  getAll: () => api.get<TripPlan[]>("/plans"),
  getById: (id: string) => api.get<TripPlan>(`/plans/${id}`),
  create: (plan: Partial<TripPlan>) => api.post<TripPlan>("/plans", plan),
  update: (id: string, plan: Partial<TripPlan>) =>
    api.put<TripPlan>(`/plans/${id}`, plan),
  delete: (id: string) => api.delete(`/plans/${id}`),
};
