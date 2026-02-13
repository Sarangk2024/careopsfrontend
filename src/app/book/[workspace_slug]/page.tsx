"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { createBooking } from "@/services/bookings";
import { getWorkspaceBySlug } from "@/services/workspace"; // New import
import { getPublicBookingTypes } from "@/services/booking_types"; // New import
import { Booking, PublicBookingCreate, Workspace, BookingType } from "@/types"; // New types
import { format } from 'date-fns'; // For better date formatting if needed

export default function PublicBookingPage() {
  const { workspace_slug } = useParams();

  const [workspace, setWorkspace] = useState<WorkspaceOut | null>(null);
  const [bookingTypes, setBookingTypes] = useState<BookingType[]>([]);
  const [loadingInitialData, setLoadingInitialData] = useState(true);
  const [initialDataError, setInitialDataError] = useState<string | null>(null);

  const [selectedBookingTypeId, setSelectedBookingTypeId] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);


  // Fetch workspace details and booking types
  useEffect(() => {
    if (!workspace_slug) return;

    const fetchData = async () => {
      try {
        setLoadingInitialData(true);
        // 1. Fetch workspace details
        const fetchedWorkspace = await getWorkspaceBySlug(workspace_slug as string);
        setWorkspace(fetchedWorkspace);

        // 2. Fetch active booking types for this workspace
        const fetchedBookingTypes = await getPublicBookingTypes(fetchedWorkspace.id);
        setBookingTypes(fetchedBookingTypes);

      } catch (err: any) {
        setInitialDataError(err.message || "Failed to load booking page data.");
        console.error(err);
      } finally {
        setLoadingInitialData(false);
      }
    };
    fetchData();
  }, [workspace_slug]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!workspace) {
      setError("Workspace not loaded.");
      return;
    }
    if (!selectedBookingTypeId) {
      setError("Please select a Booking Type.");
      return;
    }
    if (!guestName || !guestEmail) {
      setError("Name and Email are required.");
      return;
    }
    if (!startTime || !endTime) {
      setError("Start and End time are required.");
      return;
    }

    const bookingData: PublicBookingCreate = {
      workspace_id: workspace.id,
      booking_type_id: selectedBookingTypeId,
      contact_name: guestName,
      contact_email: guestEmail,
      start_time: new Date(startTime).toISOString(),
      end_time: new Date(endTime).toISOString(),
    };

    try {
      setSubmitting(true);
      await createBooking(bookingData);
      setSuccess(true);

      // reset form
      setSelectedBookingTypeId("");
      setGuestName("");
      setGuestEmail("");
      setStartTime("");
      setEndTime("");
    } catch (err: any) {
      setError(err.message || "Failed to create booking.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };


  if (loadingInitialData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-gray-700">Loading booking page...</p>
      </div>
    );
  }

  if (initialDataError) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-red-600">{initialDataError}</p>
      </div>
    );
  }

  if (!workspace) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-red-600">Workspace not found.</p>
      </div>
    );
  }


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-900">
          Book an Appointment for {workspace.business_name}
        </h2>

        {success && (
          <div className="p-4 text-white bg-green-500 rounded-md">
            Booking created successfully!
          </div>
        )}

        {error && (
          <div className="p-4 text-white bg-red-500 rounded-md">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Guest Name */}
          <div>
            <label htmlFor="guestName" className="block text-sm font-medium text-gray-700">
              Your Name
            </label>
            <input
              type="text"
              id="guestName"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="block w-full px-3 py-2 mt-1 border rounded-md"
            />
          </div>

          {/* Guest Email */}
          <div>
            <label htmlFor="guestEmail" className="block text-sm font-medium text-gray-700">
              Your Email
            </label>
            <input
              type="email"
              id="guestEmail"
              required
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
              className="block w-full px-3 py-2 mt-1 border rounded-md"
            />
          </div>

          {/* Booking Type Dropdown */}
          <div>
            <label htmlFor="bookingTypeId" className="block text-sm font-medium text-gray-700">
              Select Service
            </label>
            <select
              id="bookingTypeId"
              required
              value={selectedBookingTypeId}
              onChange={(e) => setSelectedBookingTypeId(e.target.value)}
              className="block w-full px-3 py-2 mt-1 border rounded-md"
            >
              <option value="">Choose a service</option>
              {bookingTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name} ({type.duration_minutes} mins)
                </option>
              ))}
            </select>
            {bookingTypes.length === 0 && (
              <p className="text-sm text-red-500 mt-1">No active services available for this workspace.</p>
            )}
          </div>

          {/* Start Time */}
          <div>
            <label htmlFor="startTime" className="block text-sm font-medium text-gray-700">
              Start Time
            </label>
            <input
              type="datetime-local"
              required
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="block w-full px-3 py-2 mt-1 border rounded-md"
            />
          </div>

          {/* End Time */}
          <div>
            <label htmlFor="endTime" className="block text-sm font-medium text-gray-700">
              End Time
            </label>
            <input
              type="datetime-local"
              required
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="block w-full px-3 py-2 mt-1 border rounded-md"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full px-4 py-2 font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50"
          >
            {submitting ? "Booking..." : "Book Now"}
          </button>
        </form>
      </div>
    </div>
  );
}
