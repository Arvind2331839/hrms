import axios from "axios";

const API = axios.create({
  baseURL: "https://your-api-url.com", // backend URL
  withCredentials: true, // future-proof
});

// Request interceptor
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // JWT token

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor (optional)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default API;
