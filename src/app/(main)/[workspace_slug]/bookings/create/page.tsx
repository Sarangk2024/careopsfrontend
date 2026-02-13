"use client";

import { useState, useEffect } from "react";
import { createAuthenticatedBooking } from "../../../../../services/bookings";
import { getBookingTypes } from "../../../../../services/booking_types";
import { getContacts } from "../../../../../services/contacts";
import { Booking, BookingType, Contact, BookingCreateAuthenticated } from "../../../../../types";
import { useDashboardRefresh } from "@/context/DashboardRefreshContext";

const isValidUUID = (uuid: string) => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
};

export default function CreateBookingPage() {
  const [bookingTypeId, setBookingTypeId] = useState("");
  const [contactId, setContactId] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [bookingTypes, setBookingTypes] = useState<BookingType[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const { triggerRefresh } = useDashboardRefresh();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedBookingTypes = await getBookingTypes();
        setBookingTypes(fetchedBookingTypes);

        const fetchedContacts = await getContacts();
        setContacts(fetchedContacts);
      } catch (err) {
        setError("Failed to load booking options.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!bookingTypeId) {
      setError("Please select a Booking Type.");
      return;
    }
    if (!contactId) {
      setError("Please select a Contact.");
      return;
    }
    const booking: BookingCreateAuthenticated = {
      booking_type_id: bookingTypeId,
      contact_id: contactId,
      start_time: new Date(startTime).toISOString(),
      end_time: new Date(endTime).toISOString(),
    };
    try {
      await createAuthenticatedBooking(booking);
      setSuccess(true);
      triggerRefresh(); // Trigger dashboard refresh
      console.log('Booking created successfully, triggering dashboard refresh.');
    } catch (err) {
      setError("Failed to create booking.");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-900">
          Create New Booking
        </h2>
        {success && (
          <div className="p-4 text-white bg-green-500 rounded-md">
            Booking created successfully!
          </div>
        )}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="p-4 text-white bg-red-500 rounded-md">
              {error}
            </div>
          )}

          {loading ? (
            <p className="text-center text-gray-700">Loading booking options...</p>
          ) : (
            <>
              {/* Booking Type Dropdown */}
              <div>
                <label htmlFor="bookingTypeId" className="block text-sm font-medium text-gray-700">
                  Booking Type
                </label>
                <select
                  id="bookingTypeId"
                  required
                  value={bookingTypeId}
                  onChange={(e) => setBookingTypeId(e.target.value)}
                  className="block w-full px-3 py-2 mt-1 text-gray-900 border rounded-md"
                >
                  <option value="">Select a Booking Type</option>
                  {bookingTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.name} ({type.duration_minutes} mins)
                    </option>
                  ))}
                </select>
                {bookingTypes.length === 0 && (
                  <p className="text-sm text-red-500 mt-1">No booking types available. Please create one.</p>
                )}
              </div>

              {/* Contact Dropdown */}
              <div>
                <label htmlFor="contactId" className="block text-sm font-medium text-gray-700">
                  Contact
                </label>
                <select
                  id="contactId"
                  required
                  value={contactId}
                  onChange={(e) => setContactId(e.target.value)}
                  className="block w-full px-3 py-2 mt-1 text-gray-900 border rounded-md"
                >
                  <option value="">Select a Contact</option>
                  {contacts.map((contact) => (
                    <option key={contact.id} value={contact.id}>
                      {contact.name} ({contact.email})
                    </option>
                  ))}
                </select>
                {contacts.length === 0 && (
                  <p className="text-sm text-red-500 mt-1">No contacts available. Please create one.</p>
                )}
              </div>
            </>
          )}
          <div>
            <label htmlFor="startTime" className="block text-sm font-medium text-gray-700">
              Start Time
            </label>
            <input
              id="startTime"
              type="datetime-local"
              required
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="block w-full px-3 py-2 mt-1 text-gray-900 border rounded-md"
            />
          </div>
          <div>
            <label htmlFor="endTime" className="block text-sm font-medium text-gray-700">
              End Time
            </label>
            <input
              id="endTime"
              type="datetime-local"
              required
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="block w-full px-3 py-2 mt-1 text-gray-900 border rounded-md"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 font-medium text-white bg-indigo-600 rounded-md"
            >
              Book Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}