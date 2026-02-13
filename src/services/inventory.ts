import { InventoryItem } from "@/types";
import { authHeaders, handleResponse, getWorkspaceApiUrl } from "./apiClient";

export const getInventoryItems = async (): Promise<InventoryItem[]> => {
  const response = await fetch(getWorkspaceApiUrl(`/inventory/`), {
    headers: authHeaders(),
  });
  return handleResponse(response);
};

export const createInventoryItem = async (item: Partial<InventoryItem>): Promise<InventoryItem> => {
    const response = await fetch(getWorkspaceApiUrl(`/inventory/`), {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(item),
    });
    return handleResponse(response);
};

export const updateInventoryItem = async (id: string, item: Partial<InventoryItem>): Promise<InventoryItem> => {
    const response = await fetch(getWorkspaceApiUrl(`/inventory/${id}`), {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify(item),
    });
    return handleResponse(response);
};
