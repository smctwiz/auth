
import type { AuthResponse, LoginPayload, RegisterPayload } from "../types/auth";

const API_URL = import.meta.env.VITE_API_URL || "";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(
    `${API_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`,
    {
      ...options,
      credentials: "include",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...options.headers,
      },
    }
  );

  const text = await res.text();

  let data: any = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { message: text || "Invalid server response" };
  }

  if (!res.ok) {
    throw new ApiError(
      data.message ?? res.statusText ?? "Request failed",
      res.status
    );
  }

  return data as T;
}

export const api = {
  csrf: async () => {
    return request<void>("sanctum/csrf-cookie");
  },

  login: async (payload: LoginPayload) => {
    await api.csrf();

    return request<AuthResponse>("api/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  register: async (payload: RegisterPayload) => {
    await api.csrf();

    return request<AuthResponse>("api/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  logout: async () => {
    return request<void>("api/logout", {
      method: "POST",
    });
  },

  user: async () => {
    return request<AuthResponse>("api/user");
  },
};
