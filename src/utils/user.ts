// src/api/index.ts
import HttpClient from "./httpBase";

const envUrl = import.meta.env.VITE_API_BASE_URL;
const API_BASE_URL = envUrl !== undefined ? envUrl : 'http://localhost:8000';

export const api = new HttpClient({
  baseURL: API_BASE_URL ? `${API_BASE_URL}/api` : '/api',
  getToken: () => localStorage.getItem("token"),
});
