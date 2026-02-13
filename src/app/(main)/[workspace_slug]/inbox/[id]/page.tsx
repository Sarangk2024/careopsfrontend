"use client";

import { useEffect, useState } from "react";
import { Message } from "@/types";
import { getConversationMessages, replyToConversation } from "@/services/inbox";
import { useParams } from "next/navigation";

export default function ConversationDetailPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [reply, setReply] = useState("");
  const params = useParams();
  const id = params.id as string;

  const fetchMessages = async () => {
    if (id) {
      try {
        const data = await getConversationMessages(id);
        setMessages(data);
      } catch (err) {
        setError("Failed to fetch messages.");
        console.error(err);
      }
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [id]);

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    try {
      await replyToConversation(id, reply);
      setReply("");
      fetchMessages(); // Refresh messages after sending
    } catch (err) {
      setError("Failed to send reply.");
      console.error(err);
    }
  };

  return (
    <div className="container px-4 py-8 mx-auto">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Conversation</h1>
      {error && (
        <div className="p-4 text-white bg-red-500 rounded-md">{error}</div>
      )}
      <div className="space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`p-4 rounded-lg ${msg.sender_type === 'staff' ? 'bg-blue-100 ml-auto' : 'bg-gray-200'}`}>
            <p className="text-sm text-gray-800">{msg.content}</p>
            <p className="text-xs text-right text-gray-500">{new Date(msg.timestamp).toLocaleString()}</p>
          </div>
        ))}
      </div>
      <form onSubmit={handleReply} className="mt-8">
        <textarea
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          className="w-full p-2 border rounded-md"
          placeholder="Type your reply..."
        />
        <button type="submit" className="px-4 py-2 mt-2 font-bold text-white bg-indigo-600 rounded-md">
          Send
        </button>
      </form>
    </div>
  );
}
