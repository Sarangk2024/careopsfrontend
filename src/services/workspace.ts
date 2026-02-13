import { WorkspaceCreate, WorkspaceOut } from "@/types"; // Add WorkspaceOut
import { API_URL, authHeaders, handleResponse } from "./apiClient";

export const getWorkspaceBySlug = async (slug: string): Promise<WorkspaceOut> => {
    const response = await fetch(`${API_URL}/public/workspace/${slug}`); // No auth needed for public endpoint
    return handleResponse(response);
};

export const createWorkspace = async (workspace: WorkspaceCreate) => {
  const response = await fetch(`${API_URL}/workspace/create`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(workspace),
  });
  return handleResponse(response);
};

export const activateWorkspace = async () => {
  const response = await fetch(`${API_URL}/workspace/activate`, {
    method: "POST",
    headers: authHeaders(),
  });
  return handleResponse(response);
};

export const getDashboardStats = async () => {
  const response = await fetch(`${API_URL}/workspace/dashboard`, {
    headers: authHeaders(),
  });
  return handleResponse(response);
};

export const getMyWorkspace = async (): Promise<WorkspaceOut> => {
    const response = await fetch(`${API_URL}/workspace/me`, {
        headers: authHeaders(),
    });
    return handleResponse(response);
};
