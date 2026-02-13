"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { createConversation } from "../../../../../services/inbox";
import { ConversationCreate, Contact } from "../../../../../types";
import { getContacts } from "../../../../../services/contacts";

export default function CreateConversationPage() {
  const [contactId, setContactId] = useState("");
  const [initialMessage, setInitialMessage] = useState("");
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { workspace_slug } = useParams();

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const data = await getContacts();
        setContacts(data);
      } catch (err) {
        setError("Failed to fetch contacts.");
        console.error(err);
      }
    };
    fetchContacts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const conversation: ConversationCreate = {
      contact_id: contactId,
      initial_message: initialMessage,
    };
    try {
      await createConversation(conversation);
      router.push(`/${workspace_slug}/inbox`);
    } catch (err) {
      setError("Failed to create conversation.");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-900">
          Start New Conversation
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="p-4 text-white bg-red-500 rounded-md">
              {error}
            </div>
          )}
          <div>
            <label
              htmlFor="contactId"
              className="block text-sm font-medium text-gray-700"
            >
              Contact
            </label>
            <select
              id="contactId"
              name="contactId"
              required
              value={contactId}
              onChange={(e) => setContactId(e.target.value)}
              className="block w-full px-3 py-2 mt-1 text-gray-900 border rounded-md"
            >
              <option value="">Select a contact</option>
              {contacts.map((contact) => (
                <option key={contact.id} value={contact.id}>
                  {contact.name} ({contact.email})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="initialMessage"
              className="block text-sm font-medium text-gray-700"
            >
              Initial Message
            </label>
            <textarea
              id="initialMessage"
              name="initialMessage"
              required
              value={initialMessage}
              onChange={(e) => setInitialMessage(e.target.value)}
              className="block w-full px-3 py-2 mt-1 text-gray-900 border rounded-md"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 font-medium text-white bg-indigo-600 rounded-md"
            >
              Start Conversation
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
