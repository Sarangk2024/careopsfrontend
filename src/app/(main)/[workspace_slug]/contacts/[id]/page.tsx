"use client";

import { useEffect, useState } from "react";
import { Contact } from "../../../../../types";
import { getContact } from "../../../../../services/contacts";
import { useParams } from "next/navigation";

export default function ContactDetailPage() {
  const [contact, setContact] = useState<Contact | null>(null);
  const [error, setError] = useState<string | null>(null);
  const params = useParams();
  const id = params.id as string;

  useEffect(() => {
    if (id) {
      const fetchContact = async () => {
        try {
          const data = await getContact(id);
          setContact(data);
        } catch (err) {
          setError("Failed to fetch contact details.");
          console.error(err);
        }
      };
      fetchContact();
    }
  }, [id]);

  return (
    <div className="container px-4 py-8 mx-auto">
      {error && (
        <div className="p-4 text-white bg-red-500 rounded-md">{error}</div>
      )}
      {contact ? (
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h1 className="mb-4 text-3xl font-bold text-gray-900">{contact.name}</h1>
          <p className="text-lg text-gray-700">
            <strong>Email:</strong> {contact.email}
          </p>
          {contact.phone && (
            <p className="text-lg text-gray-700">
              <strong>Phone:</strong> {contact.phone}
            </p>
          )}
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
