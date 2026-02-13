// import { UserCreate } from "../types";

// const API_URL = "http://127.0.0.1:8000";

// export const register = async (user: UserCreate) => {
//   const response = await fetch(`${API_URL}/auth/register`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(user),
//   });

//   if (!response.ok) {
//     throw new Error("Registration failed");
//   }

//   return response.json();
// };

// export const login = async (email: string, password: string) => {
//   const params = new URLSearchParams();
//   params.append('username', email);
//   params.append('password', password);

//   const response = await fetch(`${API_URL}/auth/login`, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/x-www-form-urlencoded',
//     },
//     body: params,
//   });

//   if (!response.ok) {
//     throw new Error('Login failed');
//   }

//   return response.json();
// };

import { UserCreate } from "@/types";
import { API_URL, handleResponse } from "./apiClient"; // Only API_URL and handleResponse needed

// -----------------------------
// Register
// -----------------------------
export const register = async (user: UserCreate) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  return handleResponse(response); // handleResponse will throw if !response.ok, otherwise return json
};

// -----------------------------
// Login
// -----------------------------
export const login = async (email: string, password: string) => {
  const params = new URLSearchParams();
  params.append('username', email);
  params.append('password', password);

  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Login failed');
  }

  const data = await response.json();
  if (data.access_token) {
   localStorage.setItem("access_token", data.access_token);
  }
  return data;
};
