import axios from "axios";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1",
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 12000
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("marketflow_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error?.response?.data || error)
);

export async function placeholderRequest({ method = "GET", url, params, payload, data }) {
  await new Promise((resolve) => window.setTimeout(resolve, 180));

  return {
    data,
    meta: {
      method,
      url,
      params: params || null,
      payload: payload || null,
      placeholder: true
    }
  };
}
