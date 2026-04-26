import axios from "axios";
import { MOCK_PROFILE, MOCK_USER } from "./mockData.js";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").trim();

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // For refresh token cookies
});

// Enable mock mode in development when backend is not available
const ENABLE_MOCK_MODE = localStorage.getItem("MOCK_MODE") === "true";
const isValidToken = (token) => token && token !== "undefined" && token !== "null";

// Interceptor to add Authorization token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    // Don't add the Bearer token to authentication routes (login, register, forgot-password, etc.)
    // as it can confuse the backend or trigger CORS preflight failures incorrectly.
    if (isValidToken(token) && !config.url.includes("/auth/")) {

      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor to handle token refresh and mock data
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    const isNetworkError = !error.response;
    const shouldUseMock = ENABLE_MOCK_MODE || isNetworkError;

    if (shouldUseMock) {

      // Mock Login success to allow UI testing without backend
      if (originalRequest.url?.includes("/auth/login")) {
        return Promise.resolve({ data: { access_token: "mock-access-token-xyz" } });
      }

      if (originalRequest.method === "get") {
        const url = originalRequest.url;
        if (url.includes("/profiles")) return Promise.resolve({ data: MOCK_PROFILE });
        if (url.includes("/user") || url.includes("/me")) return Promise.resolve({ data: MOCK_USER });
      }
    }

    // Log the error for easier debugging in browser console
    console.error(`[API Error] ${originalRequest.method?.toUpperCase()} ${originalRequest.url}:`, error.response?.data || error.message);

    // If we get a 401 (Unauthorized), it means the session is invalid or expired.
    if (error.response?.status === 401 && !originalRequest.url?.includes("/auth/")) {
      localStorage.removeItem("access_token");
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);

  },
);

export default api;
