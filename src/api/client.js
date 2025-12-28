// src/api/axios.js or axios.ts
import axios from "axios";
import i18n from "../i18n";

const api = axios.create({
  baseURL: "https://modren-tech.iq/api", // Should be your real API base URL
});

// Add the lang header dynamically to every request
api.interceptors.request.use((config) => {
  config.headers["lang"] = i18n.language || "en"; // or "ar"
  return config;
});

export default api;
