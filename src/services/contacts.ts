import { Contact, ContactCreateAuthenticated } from "@/types";
import { getWorkspaceApiUrl, authHeaders, handleResponse } from "./apiClient";

export const getContacts = async (): Promise<Contact[]> => {
  const response = await fetch(getWorkspaceApiUrl(`/contacts/`), {
    headers: authHeaders(),
  });

  return handleResponse(response);
};

export const getContact = async (id: string): Promise<Contact> => {
  const response = await fetch(getWorkspaceApiUrl(`/contacts/${id}`), {
    headers: authHeaders(),
  });

  return handleResponse(response);
};

export const createContact = async (
  contact: ContactCreateAuthenticated
): Promise<Contact> => {
  const response = await fetch(getWorkspaceApiUrl(`/contacts/`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(contact),
  });

  return handleResponse(response);
};
