import axios from "axios";

declare global {
  interface Window {
    __ENV__?: {
      VITE_API_URL?: string;
    };
  }
}

const getApiBaseUrl = (): string => {
  const runtimeUrl = window.__ENV__?.VITE_API_URL?.trim();
  if (runtimeUrl) return runtimeUrl.replace(/\/+$/, "");

  const buildUrl = import.meta.env.VITE_API_URL?.trim();
  if (buildUrl) return buildUrl.replace(/\/+$/, "");

  return "http://localhost:8080";
};

export const apiClient = axios.create({
  baseURL: getApiBaseUrl(),
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT on every request
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Global 401 handler — clears token and redirects to login
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("accessToken");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);