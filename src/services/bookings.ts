import {
  Booking,
  BookingCreateAuthenticated,
  BookingStatusUpdate,
  PublicBookingCreate, // New import
} from "@/types";
import { API_URL, authHeaders, handleResponse, getWorkspaceApiUrl } from "./apiClient";

/* -----------------------------
   Get All Bookings (Auth)
----------------------------- */
export const getBookings = async (): Promise<Booking[]> => {
  const response = await fetch(getWorkspaceApiUrl(`/bookings/`), {
    headers: authHeaders(),
  });

  return handleResponse(response);
};

/* -----------------------------
   Get Single Booking (Auth) - New
----------------------------- */
export const getBooking = async (id: string): Promise<Booking> => {
  const response = await fetch(getWorkspaceApiUrl(`/bookings/${id}`), {
    headers: authHeaders(),
  });

  return handleResponse(response);
};

/* -----------------------------
   Create Authenticated Booking
----------------------------- */
export const createAuthenticatedBooking = async (
  booking: BookingCreateAuthenticated
): Promise<Booking> => {
  const response = await fetch(getWorkspaceApiUrl(`/bookings/`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(booking),
  });

  return handleResponse(response);
};

/* -----------------------------
   Update Booking Status (Auth) - New
----------------------------- */
export const updateBookingStatus = async (
  id: string,
  newStatus: string
): Promise<Booking> => {
  const response = await fetch(getWorkspaceApiUrl(`/bookings/${id}/status`), {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({ status: newStatus } as BookingStatusUpdate), // Cast to ensure correct schema
  });

  return handleResponse(response);
};

/* -----------------------------
   Create Public Booking
----------------------------- */
export const createBooking = async (
  bookingData: PublicBookingCreate
): Promise<Booking> => {
  const response = await fetch(`${API_URL}/public/book`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookingData), // Use bookingData
  });

  return handleResponse(response);
};
