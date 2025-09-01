import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000", // Flask API
  timeout: 10000,
});
// frontend/src/services/api.js
export async function getDiabetesData() {
  const res = await fetch("http://127.0.0.1:5000/api/data");
  return res.json();
}

export default api;
