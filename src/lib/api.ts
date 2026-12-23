import axios from "axios";

export function errorMessages(e: unknown): string[] {
  if (axios.isAxiosError(e)) {
    const m = e.response?.data?.message;
    if (m) return Array.isArray(m) ? m : [m];
    return [e.message];
  }
  return ["Something went wrong"];
}

const api = axios.create({
  baseURL: "http://localhost:4000",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;