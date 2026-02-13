"use client";

import { useState, useEffect } from "react";
import { getBookingTypes, createBookingType } from "../../../../services/booking_types";
import { BookingType } from "../../../../types";
import { useDashboardRefresh } from "@/context/DashboardRefreshContext";

export default function BookingTypesPage() {
  const [bookingTypes, setBookingTypes] = useState<BookingType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newBookingTypeName, setNewBookingTypeName] = useState("");
  const [newBookingTypeDuration, setNewBookingTypeDuration] = useState(60);
  const [newBookingTypeLocation, setNewBookingTypeLocation] = useState("");
  const { triggerRefresh } = useDashboardRefresh();

  useEffect(() => {
    fetchBookingTypes();
  }, []);

  const fetchBookingTypes = async () => {
    try {
      setLoading(true);
      const data = await getBookingTypes();
      setBookingTypes(data);
    } catch (err) {
      setError("Failed to load booking types.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBookingType = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await createBookingType({
        name: newBookingTypeName,
        duration_minutes: newBookingTypeDuration,
        location: newBookingTypeLocation || null, // FastAPI expects null for optional
      });
      setNewBookingTypeName("");
      setNewBookingTypeDuration(60);
      setNewBookingTypeLocation("");
      fetchBookingTypes(); // Refresh the list
      triggerRefresh(); // Trigger dashboard refresh
      console.log('Booking type created successfully, triggering dashboard refresh.');
    } catch (err) {
      setError("Failed to create booking type.");
      console.error(err);
    }
  };

  if (loading) {
    return <div className="p-4">Loading booking types...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">{error}</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Booking Types</h1>

      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-3">Create New Booking Type</h2>
        <form onSubmit={handleCreateBookingType} className="space-y-4">
          <div>
            <label htmlFor="typeName" className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              id="typeName"
              value={newBookingTypeName}
              onChange={(e) => setNewBookingTypeName(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="typeDuration" className="block text-sm font-medium text-gray-700">
              Duration (minutes)
            </label>
            <input
              type="number"
              id="typeDuration"
              value={newBookingTypeDuration}
              onChange={(e) => setNewBookingTypeDuration(parseInt(e.target.value))}
              required
              min="1"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="typeLocation" className="block text-sm font-medium text-gray-700">
              Location (Optional)
            </label>
            <input
              type="text"
              id="typeLocation"
              value={newBookingTypeLocation}
              onChange={(e) => setNewBookingTypeLocation(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Create Booking Type
          </button>
        </form>
      </div>

      {bookingTypes.length === 0 ? (
        <p className="text-gray-700">No booking types found. Create one above!</p>
      ) : (
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-3">Existing Booking Types</h2>
          <ul className="divide-y divide-gray-200">
            {bookingTypes.map((type) => (
              <li key={type.id} className="py-3 flex justify-between items-center">
                <div>
                  <p className="text-lg font-medium text-gray-900">{type.name}</p>
                  <p className="text-sm text-gray-500">{type.duration_minutes} minutes</p>
                  {type.location && <p className="text-sm text-gray-500">Location: {type.location}</p>}
                </div>
                {/* Add edit/delete functionality later if needed */}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
