"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Alert } from "@/types";
import { getAlerts, resolveAlert } from "../../../../services/alerts";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { workspace_slug } = useParams();

  const fetchAlerts = async () => {
    try {
      const data = await getAlerts();
      setAlerts(data);
    } catch (err) {
      setError("Failed to fetch alerts.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  const handleResolve = async (id: string) => {
    try {
      await resolveAlert(id);
      fetchAlerts(); // Refresh alerts after resolving
    } catch (err) {
      setError("Failed to resolve alert.");
      console.error(err);
    }
  };

  return (
    <div className="container px-4 py-8 mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Alerts</h1>
        <Link href={`/${workspace_slug}/alerts/create`} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700">
          Create New Alert
        </Link>
      </div>
      {error && (
        <div className="p-4 text-white bg-red-500 rounded-md">{error}</div>
      )}
      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className="flex items-center justify-between p-4 bg-yellow-100 rounded-lg shadow-md">
            <div>
              <p className="font-bold">{alert.type}</p>
              <p>{alert.message}</p>
              {alert.link_path && <a href={alert.link_path} className="text-blue-500 hover:underline">View Details</a>}
            </div>
            <button onClick={() => handleResolve(alert.id)} className="px-4 py-2 font-bold text-white bg-green-500 rounded-md">
              Resolve
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
