"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getBooking, updateBookingStatus } from "../../../../../services/bookings";
import { getBookingTypes } from "../../../../../services/booking_types";
import { getContacts } from "../../../../../services/contacts";
import { Booking, BookingType, Contact } from "../../../../../types";
import { useDashboardRefresh } from "@/context/DashboardRefreshContext"; // To trigger dashboard update

export default function BookingDetailPage() {
  const { booking_id } = useParams();
  const router = useRouter();
  const { triggerRefresh } = useDashboardRefresh();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentStatus, setCurrentStatus] = useState<string>("");
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [statusUpdateError, setStatusUpdateError] = useState<string | null>(null);

  const [bookingTypeMap, setBookingTypeMap] = useState<Map<string, string>>(new Map());
  const [contactMap, setContactMap] = useState<Map<string, string>>(new Map());

  // Fetch booking details and related data
  useEffect(() => {
    if (!booking_id) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const [fetchedBooking, fetchedBookingTypes, fetchedContacts] = await Promise.all([
          getBooking(booking_id as string),
          getBookingTypes(),
          getContacts(),
        ]);
        setBooking(fetchedBooking);
        setCurrentStatus(fetchedBooking.status);

        const typeMap = new Map<string, string>();
        fetchedBookingTypes.forEach(type => typeMap.set(type.id, type.name));
        setBookingTypeMap(typeMap);

        const contactMap = new Map<string, string>();
        fetchedContacts.forEach(contact => contactMap.set(contact.id, contact.name));
        setContactMap(contactMap);

      } catch (err) {
        setError("Failed to load booking details.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [booking_id]);

  const handleStatusUpdate = async () => {
    if (!booking_id || !currentStatus) return;
    setIsUpdatingStatus(true);
    setStatusUpdateError(null);
    try {
      await updateBookingStatus(booking_id as string, currentStatus);
      if (booking) {
        setBooking({ ...booking, status: currentStatus });
      }
      triggerRefresh(); // Refresh dashboard after status update
      // Optionally show a success message
    } catch (err) {
      setStatusUpdateError("Failed to update status.");
      console.error(err);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  if (loading) {
    return <div className="p-4">Loading booking details...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">{error}</div>;
  }

  if (!booking) {
    return <div className="p-4">Booking not found.</div>;
  }

  // Defined booking statuses for the dropdown
  const bookingStatuses = ["confirmed", "completed", "no_show"];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Booking Details</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="mb-2"><span className="font-semibold">Booking ID:</span> {booking.id}</p>
        <p className="mb-2"><span className="font-semibold">Booking Type:</span> {bookingTypeMap.get(booking.booking_type_id) || booking.booking_type_id}</p>
        <p className="mb-2"><span className="font-semibold">Contact:</span> {contactMap.get(booking.contact_id) || booking.contact_id}</p>
        <p className="mb-2"><span className="font-semibold">Start Time:</span> {new Date(booking.start_time).toLocaleString()}</p>
        <p className="mb-2"><span className="font-semibold">End Time:</span> {new Date(booking.end_time).toLocaleString()}</p>
        
        <div className="mt-4 flex items-center space-x-3">
          <label htmlFor="bookingStatus" className="font-semibold">Status:</label>
          <select
            id="bookingStatus"
            value={currentStatus}
            onChange={(e) => setCurrentStatus(e.target.value)}
            className="px-3 py-2 border rounded-md"
            disabled={isUpdatingStatus}
          >
            {bookingStatuses.map(status => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
          <button
            onClick={handleStatusUpdate}
            disabled={isUpdatingStatus || currentStatus === booking.status}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-gray-400"
          >
            {isUpdatingStatus ? "Updating..." : "Update Status"}
          </button>
        </div>
        {statusUpdateError && <p className="text-red-500 text-sm mt-2">{statusUpdateError}</p>}
      </div>
    </div>
  );
}
