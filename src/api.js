import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true, // For refresh token cookies
});

// Interceptor to add Authorization token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  // Don't add the Bearer token to authentication routes (login, register, refresh)
  // as it can confuse the backend or trigger CORS preflight failures incorrectly.
  if (token && !config.url.includes("/auth/")) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // Condition: 401 Unauthorized and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        // Use a direct axios call for refresh to avoid the 'api' instance interceptors
        // which might add an expired Bearer token.
        const res = await axios.post("http://localhost:8000/auth/refresh", {}, { 
          withCredentials: true 
        });

        if (res.data?.access_token) {
          const newToken = res.data.access_token;
          localStorage.setItem("access_token", newToken);
          
          // Update the original request with the new token and retry
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Only redirect if the refresh call explicitly fails with 401/403
        // This prevents logging out for generic network errors or CORS preflight failures.
        if (refreshError.response?.status === 401 || refreshError.response?.status === 403) {
          localStorage.removeItem("access_token");
          if (!window.location.pathname.includes("/login")) {
            window.location.href = "/login";
          }
        }
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  },
);

export default api;
