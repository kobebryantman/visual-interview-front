// src/api/index.ts
import HttpClient from "./httpBase";

export const api = new HttpClient({
  baseURL: "http://localhost:8000/api",
  getToken: () => localStorage.getItem("access_token"),
});
