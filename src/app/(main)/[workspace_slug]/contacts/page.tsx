"use client";

import { useState, useEffect } from "react";
import { getContacts, createContact } from "../../../../services/contacts";
import { Contact } from "../../../../types";
import { useDashboardRefresh } from "@/context/DashboardRefreshContext";

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newContactName, setNewContactName] = useState("");
  const [newContactEmail, setNewContactEmail] = useState("");
  const [newContactPhone, setNewContactPhone] = useState("");
  const { triggerRefresh } = useDashboardRefresh();

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const data = await getContacts();
      setContacts(data);
    } catch (err) {
      setError("Failed to load contacts.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await createContact({
        name: newContactName,
        email: newContactEmail,
        phone: newContactPhone || null, // FastAPI expects null for optional
      });
      setNewContactName("");
      setNewContactEmail("");
      setNewContactPhone("");
      fetchContacts(); // Refresh the list
      triggerRefresh(); // Trigger dashboard refresh
      console.log('Contact created successfully, triggering dashboard refresh.');
    } catch (err) {
      setError("Failed to create contact.");
      console.error(err);
    }
  };

  if (loading) {
    return <div className="p-4">Loading contacts...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">{error}</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Contacts</h1>

      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-3">Create New Contact</h2>
        <form onSubmit={handleCreateContact} className="space-y-4">
          <div>
            <label htmlFor="contactName" className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              id="contactName"
              value={newContactName}
              onChange={(e) => setNewContactName(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="contactEmail"
              value={newContactEmail}
              onChange={(e) => setNewContactEmail(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="contactPhone" className="block text-sm font-medium text-gray-700">
              Phone (Optional)
            </label>
            <input
              type="text"
              id="contactPhone"
              value={newContactPhone}
              onChange={(e) => setNewContactPhone(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Create Contact
          </button>
        </form>
      </div>

      {contacts.length === 0 ? (
        <p className="text-gray-700">No contacts found. Create one above!</p>
      ) : (
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-3">Existing Contacts</h2>
          <ul className="divide-y divide-gray-200">
            {contacts.map((contact) => (
              <li key={contact.id} className="py-3 flex justify-between items-center">
                <div>
                  <p className="text-lg font-medium text-gray-900">{contact.name}</p>
                  <p className="text-sm text-gray-500">{contact.email}</p>
                  {contact.phone && <p className="text-sm text-gray-500">Phone: {contact.phone}</p>}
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
