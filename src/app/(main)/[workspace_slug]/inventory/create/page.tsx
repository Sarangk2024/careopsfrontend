"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { createInventoryItem } from "../../../../../services/inventory";
import { InventoryItemCreate } from "../../../../../types";

export default function CreateInventoryItemPage() {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [lowThreshold, setLowThreshold] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { workspace_slug } = useParams();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const item: InventoryItemCreate = {
      name,
      quantity,
      low_threshold: lowThreshold || undefined,
    };
    try {
      await createInventoryItem(item);
      router.push(`/${workspace_slug}/inventory`);
    } catch (err) {
      setError("Failed to create inventory item.");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-900">
          Create New Inventory Item
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="p-4 text-white bg-red-500 rounded-md">
              {error}
            </div>
          )}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="quantity"
              className="block text-sm font-medium text-gray-700"
            >
              Quantity
            </label>
            <input
              id="quantity"
              name="quantity"
              type="number"
              required
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="lowThreshold"
              className="block text-sm font-medium text-gray-700"
            >
              Low Threshold (Optional)
            </label>
            <input
              id="lowThreshold"
              name="lowThreshold"
              type="number"
              value={lowThreshold}
              onChange={(e) => setLowThreshold(parseInt(e.target.value))}
              className="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md shadow-sm appearance-none focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Create Inventory Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
