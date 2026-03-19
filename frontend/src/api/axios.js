import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

api.interceptors.request.use((config) => {
  // Prefer admin token when present, else citizen token
  const adminToken = localStorage.getItem("admin_token");
  const userToken = localStorage.getItem("user_token");
  if (adminToken) {
    config.headers.Authorization = `Bearer ${adminToken}`;
  } else if (userToken) {
    config.headers.Authorization = `Bearer ${userToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err.response?.status;
    const url = err.config?.url || "";

    // Handle invalid auth bootstrap tokens only; do not force global redirect
    if (status === 401) {
      const isAuthMe = url.includes("/auth/me");
      if (isAuthMe) {
        localStorage.removeItem("admin_token");
        localStorage.removeItem("user_token");
      }
    }

    // Handle 422 on /auth/me (invalid token)
    if (status === 422 && url.includes("/auth/me")) {
      localStorage.removeItem("admin_token");
      localStorage.removeItem("user_token");
    }

    return Promise.reject(err);
  }
);

export default api;

