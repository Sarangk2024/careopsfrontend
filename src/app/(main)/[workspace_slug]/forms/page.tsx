"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Form } from "@/types";
import { getForms } from "../../../../services/forms";


export default function FormsPage() {
  const [forms, setForms] = useState<Form[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { workspace_slug } = useParams();

  useEffect(() => {
    const fetchForms = async () => {
      try {
        const data = await getForms();
        setForms(data);
      } catch (err) {
        setError("Failed to fetch forms.");
        console.error(err);
      }
    };
    fetchForms();
  }, []);

  return (
    <div className="container px-4 py-8 mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Forms</h1>
        <Link href={`/${workspace_slug}/forms/create`} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700">
          Create New Form
        </Link>
      </div>
      {error && (
        <div className="p-4 text-white bg-red-500 rounded-md">{error}</div>
      )}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                Name
              </th>
              <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                Linked Booking Type
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {forms.map((form) => (
              <tr key={form.id}>
                <td className="px-6 py-4 whitespace-nowrap">{form.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{form.linked_booking_type_id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
