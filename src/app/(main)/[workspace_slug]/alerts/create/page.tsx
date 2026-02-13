"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { createAlert } from "../../../../../services/alerts";
import { AlertCreate } from "../../../../../types";

export default function CreateAlertPage() {
  const [type, setType] = useState("");
  const [message, setMessage] = useState("");
  const [linkPath, setLinkPath] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { workspace_slug } = useParams();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const alert: AlertCreate = {
      type,
      message,
      link_path: linkPath || undefined,
    };
    try {
      await createAlert(alert);
      router.push(`/${workspace_slug}/alerts`);
    } catch (err) {
      setError("Failed to create alert.");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-900">
          Create New Alert
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="p-4 text-white bg-red-500 rounded-md">
              {error}
            </div>
          )}
          <div>
            <label
              htmlFor="type"
              className="block text-sm font-medium text-gray-700"
            >
              Type
            </label>
            <input
              id="type"
              name="type"
              type="text"
              required
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="linkPath"
              className="block text-sm font-medium text-gray-700"
            >
              Link Path (Optional)
            </label>
            <input
              id="linkPath"
              name="linkPath"
              type="text"
              value={linkPath}
              onChange={(e) => setLinkPath(e.target.value)}
              className="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Create Alert
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
