import { logout } from "@/features/auth/api/logout";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import axios from "axios";

export const http = axios.create({
  baseURL: import.meta.env.VITE_SERVER_API_URL,
  withCredentials: true,
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const { data } = await axios.post(
          `${import.meta.env.VITE_SERVER_API_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );

        const newToken = data.accessToken;

        localStorage.setItem("token", newToken);

        http.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;

        return http(originalRequest);
      } catch (refreshError) {
        await logout();
        useAuthStore.getState().logout();

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
