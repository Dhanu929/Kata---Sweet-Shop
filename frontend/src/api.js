// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to attach token automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: global response interceptor that logs auth errors
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // If auth error happens we can show console message
    if (err?.response?.status === 401) {
      console.warn("Unauthorized: token missing/invalid or expired.");
    } else if (err?.response?.status === 403) {
      console.warn("Forbidden: your account lacks required permissions (admin).");
    }
    return Promise.reject(err);
  }
);

export default api;
