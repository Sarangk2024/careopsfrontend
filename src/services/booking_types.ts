// import { BookingType, BookingTypeCreate } from "@/types";

// const API_URL = "http://127.0.0.1:8000";

// const getAuthToken = () => {
//   return localStorage.getItem("token");
// };

// export const getBookingTypes = async (): Promise<BookingType[]> => {
//   const token = getAuthToken();
//   if (!token) {
//     throw new Error("No authentication token found");
//   }

//   const response = await fetch(`${API_URL}/booking-types`, {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   });

//   if (!response.ok) {
//     throw new Error("Failed to fetch booking types");
//   }

//   return response.json();
// };

// export const createBookingType = async (bookingType: BookingTypeCreate): Promise<BookingType> => {
//     const token = getAuthToken();
//     if (!token) {
//         throw new Error("No authentication token found");
//     }

//     const response = await fetch(`${API_URL}/booking-types`, {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(bookingType),
//     });

//     if (!response.ok) {
//         throw new Error("Failed to create booking type");
//     }

//     return response.json();
// };



import { BookingType, BookingTypeCreate } from "@/types";
import { API_URL, authHeaders, handleResponse, getWorkspaceApiUrl } from "./apiClient";

export const getBookingTypes = async (): Promise<BookingType[]> => {
  const response = await fetch(getWorkspaceApiUrl(`/booking-types/`), {
    headers: authHeaders(),
  });

  return handleResponse(response);
};

export const getPublicBookingTypes = async (workspaceId: string): Promise<BookingType[]> => {
    const response = await fetch(`${API_URL}/public/booking-types/${workspaceId}`); // No auth needed for public endpoint
    return handleResponse(response);
};

export const createBookingType = async (
  bookingType: BookingTypeCreate
): Promise<BookingType> => {
  const response = await fetch(getWorkspaceApiUrl(`/booking-types/`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(bookingType),
  });

  return handleResponse(response);
};
