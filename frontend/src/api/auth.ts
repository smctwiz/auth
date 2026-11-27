import type { AuthResponse, LoginPayload, RegisterPayload } from "../types/auth";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include", // send/receive cookies
    headers: { "Content-Type": "application/json", ...options.headers },
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : {};

  if (!res.ok) {
    throw new ApiError(data.message ?? res.statusText ?? "Request failed", res.status);
  }
  return data as T;
}

export const login = (payload: LoginPayload) =>
  request<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify(payload) });

export const register = (payload: RegisterPayload) =>
  request<AuthResponse>("/auth/register", { method: "POST", body: JSON.stringify(payload) });

export const logout = () => request<unknown>("/auth/logout", { method: "POST" });

export const getCurrentUser = () => request<AuthResponse>("/auth/me");
