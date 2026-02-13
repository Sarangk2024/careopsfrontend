import { Conversation, Message, ConversationCreate } from "@/types";
import { authHeaders, handleResponse, getWorkspaceApiUrl } from "./apiClient";

export const getConversations = async (): Promise<Conversation[]> => {
  const response = await fetch(getWorkspaceApiUrl(`/conversations/`), {
    headers: authHeaders(),
  });
  return handleResponse(response);
};

export const getConversationMessages = async (id: string): Promise<Message[]> => {
    const response = await fetch(getWorkspaceApiUrl(`/conversations/${id}`), {
        headers: authHeaders(),
    });
    return handleResponse(response);
};

export const replyToConversation = async (id: string, content: string): Promise<Message> => {
    const response = await fetch(getWorkspaceApiUrl(`/conversations/${id}/reply`), {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ content }),
    });
    return handleResponse(response);
};

export const createConversation = async (conversation: ConversationCreate): Promise<Conversation> => {
    const response = await fetch(getWorkspaceApiUrl(`/conversations/`), {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(conversation),
    });
    return handleResponse(response);
};
