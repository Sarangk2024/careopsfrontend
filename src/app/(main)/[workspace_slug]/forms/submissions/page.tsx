"use client";

import { useEffect, useState } from "react";
import { FormSubmission } from "@/types";
import { getFormSubmissions } from "@/services/forms";

export default function FormSubmissionsPage() {
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const data = await getFormSubmissions();
        setSubmissions(data);
      } catch (err) {
        setError("Failed to fetch form submissions.");
        console.error(err);
      }
    };
    fetchSubmissions();
  }, []);

  return (
    <div className="container px-4 py-8 mx-auto">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Form Submissions</h1>
      {error && (
        <div className="p-4 text-white bg-red-500 rounded-md">{error}</div>
      )}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                Form ID
              </th>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                Booking ID
              </th>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {submissions.map((sub) => (
              <tr key={sub.id}>
                <td className="px-6 py-4 whitespace-nowrap">{sub.form_id}</td>
                <td className="px-6 py-4 whitespace-nowrap">{sub.booking_id}</td>
                <td className="px-6 py-4 whitespace-nowrap">{sub.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
