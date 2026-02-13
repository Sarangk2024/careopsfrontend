"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getBookings } from "../../../../services/bookings";
import { getBookingTypes } from "../../../../services/booking_types"; // New import
import { getContacts } from "../../../../services/contacts"; // New import
import { Booking, BookingType, Contact } from "../../../../types";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bookingTypeMap, setBookingTypeMap] = useState<Map<string, string>>(new Map()); // New state
  const [contactMap, setContactMap] = useState<Map<string, string>>(new Map()); // New state
  const { workspace_slug } = useParams();

  useEffect(() => {
    fetchBookingsData();
  }, []);

  const fetchBookingsData = async () => {
    try {
      setLoading(true);
      // Fetch bookings
      const fetchedBookings = await getBookings();
      setBookings(fetchedBookings);

      // Fetch booking types and create map
      const fetchedBookingTypes = await getBookingTypes();
      const typeMap = new Map<string, string>();
      fetchedBookingTypes.forEach(type => typeMap.set(type.id, type.name));
      setBookingTypeMap(typeMap);

      // Fetch contacts and create map
      const fetchedContacts = await getContacts();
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

  if (loading) {
    return <div className="p-4">Loading bookings...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">{error}</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">All Bookings</h1>

      <div className="mb-4">
        <Link href={`/${workspace_slug}/bookings/create`} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
          Create New Booking
        </Link>
      </div>

      {bookings.length === 0 ? (
        <p className="text-gray-700">No bookings found. Create one to see it here!</p>
      ) : (
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-3">Existing Bookings</h2>
          <ul className="divide-y divide-gray-200">
            {bookings.map((booking) => (
              <li key={booking.id} className="py-3 flex justify-between items-center">
                <div>
                  <p className="text-lg font-medium text-gray-900">
                    <Link href={`/${workspace_slug}/bookings/${booking.id}`} className="text-indigo-600 hover:underline">
                      Booking ID: {booking.id}
                    </Link>
                  </p>
                  <p className="text-sm text-gray-500">
                    Type: {bookingTypeMap.get(booking.booking_type_id) || booking.booking_type_id}
                  </p>
                  <p className="text-sm text-gray-500">
                    Contact: {contactMap.get(booking.contact_id) || booking.contact_id}
                  </p>
                  <p className="text-sm text-gray-500">Start: {new Date(booking.start_time).toLocaleString()}</p>
                  <p className="text-sm text-gray-500">End: {new Date(booking.end_time).toLocaleString()}</p>
                  <p className="text-sm text-gray-500">Status: {booking.status}</p>
                </div>
                {/* Add more details or actions here */}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}