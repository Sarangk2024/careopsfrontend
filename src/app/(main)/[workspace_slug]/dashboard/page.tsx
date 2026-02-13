"use client";

import { useEffect, useState } from "react";
import { getDashboardStats } from "../../../../services/workspace";
import { DashboardStats } from "@/types";
import { useDashboardRefresh } from "@/context/DashboardRefreshContext";

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { refreshKey } = useDashboardRefresh();

  useEffect(() => {
    console.log('Dashboard useEffect triggered, refreshKey:', refreshKey);
    const fetchStats = async () => {
      console.log('Fetching dashboard stats...');
      try {
        const data = await getDashboardStats();
        setStats(data);
        console.log('Dashboard stats fetched:', data);
      } catch (err) {
        setError("Failed to fetch dashboard stats.");
        console.error('Error fetching dashboard stats:', err);
      }
    };
    fetchStats();
  }, [refreshKey]); // Add refreshKey to dependency array

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container px-4 py-8 mx-auto">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Dashboard</h1>

        {error && (
          <div className="p-4 text-white bg-red-500 rounded-md">{error}</div>
        )}
        {stats ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-gray-700">
                Bookings Today
              </h3>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {stats.bookings_today}
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-gray-700">
                Upcoming Bookings
              </h3>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {stats.bookings_upcoming}
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-gray-700">
                New Messages
              </h3>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {stats.messages_new}
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-gray-700">
                Pending Forms
              </h3>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {stats.forms_pending}
              </p>
            </div>
          </div>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}
