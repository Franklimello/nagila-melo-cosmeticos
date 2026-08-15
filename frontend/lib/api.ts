import axios from "axios";

import { getIdToken } from "@/lib/firebase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL && process.env.NODE_ENV !== "test") {
  console.warn(
    "NEXT_PUBLIC_API_URL is not set. Requests will fail until it is configured in .env.local.",
  );
}

export const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async (config) => {
  const token = await getIdToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const message =
        (error.response?.data as { message?: string } | undefined)?.message ??
        error.message;

      return Promise.reject(new Error(message ?? `Request failed (${status ?? "network error"})`));
    }

    return Promise.reject(error);
  },
);
