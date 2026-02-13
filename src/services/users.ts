import { User } from "@/types";
import { API_URL, authHeaders, handleResponse } from "./apiClient";

export const getMe = async (): Promise<User> => {
  const response = await fetch(`${API_URL}/users/me`, {
    headers: authHeaders(),
  });
  return handleResponse(response);
};
