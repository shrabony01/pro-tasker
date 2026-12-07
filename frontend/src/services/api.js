// Read the backend base URL from frontend/.env
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

//apiRequest
//Reusable wrapper around fetch() that automatically attaches JSON headers
//and the saved JWT Bearer token from localStorage, and throws readable errors.

export const apiRequest = async (endpoint, options = {})=>{
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });
  const data = await response.json();

  // // If Express returned a 4xx or 5xx status, throw its error message so components can display it
  if(!response.ok){
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
};