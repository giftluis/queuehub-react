// src/api/axiosClient.ts

import axios from "axios";

// 1. Configuration
const API_BASE = "http://127.0.0.1:8000/api/v1";

const axiosClient = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// 2. Request Interceptor: Automatically attach the access token
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");

  if (token) {
    // Attach the Authorization header with the Bearer token
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// 3. Response Interceptor: Handle token expiry (401 Unauthorized)
axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if the error is 401 and we haven't tried to retry yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refresh = localStorage.getItem("refresh_token");

      if (!refresh) {
        // No refresh token available, redirect to login
        localStorage.clear();
        window.location.href = "/login";
        return;
      }

      try {
        // Attempt to refresh the access token
        const res = await axios.post(`${API_BASE}/auth/token/refresh/`, {
          refresh,
        });

        // 🟢 FIX APPLIED: Use the correct key "access_token" to save the new token
        localStorage.setItem("access_token", res.data.access);

        // Update the Authorization header for the original failed request
        originalRequest.headers.Authorization = `Bearer ${res.data.access}`;

        // Re-send the original request with the new token
        return axiosClient(originalRequest);

      } catch (e) {
        // Refresh failed, clear all tokens and redirect to login
        localStorage.clear();
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default axiosClient;