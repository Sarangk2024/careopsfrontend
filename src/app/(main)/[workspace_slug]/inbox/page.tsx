"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Conversation } from "@/types";
import { getConversations } from "../../../../services/inbox";

export default function InboxPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { workspace_slug } = useParams();

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const data = await getConversations();
        setConversations(data);
      } catch (err) {
        setError("Failed to fetch conversations.");
        console.error(err);
      }
    };
    fetchConversations();
  }, []);

  return (
    <div className="container px-4 py-8 mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Inbox</h1>
        <Link href={`/${workspace_slug}/inbox/create`} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700">
          Start New Conversation
        </Link>
      </div>
      {error && (
        <div className="p-4 text-white bg-red-500 rounded-md">{error}</div>
      )}
      <div className="bg-white rounded-lg shadow-md">
        <ul>
          {conversations.map((convo) => (
            <li key={convo.id} className="p-4 border-b last:border-b-0">
              <a href={`/${workspace_slug}/inbox/${convo.id}`} className="block hover:bg-gray-50">
                <p>Conversation with: {convo.contact_id}</p>
                <p className="text-sm text-gray-500">
                  Last message: {convo.last_message_at.toLocaleString()}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
