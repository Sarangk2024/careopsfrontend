import { Alert, AlertCreate } from "@/types";
import { authHeaders, handleResponse, getWorkspaceApiUrl } from "./apiClient";

export const getAlerts = async (): Promise<Alert[]> => {
  const response = await fetch(getWorkspaceApiUrl(`/alerts/`), {
    headers: authHeaders(),
  });
  return handleResponse(response);
};

export const resolveAlert = async (id: string): Promise<Alert> => {
    const response = await fetch(getWorkspaceApiUrl(`/alerts/${id}/resolve`), {
        method: "PATCH",
        headers: authHeaders(),
    });
    return handleResponse(response);
};

export const createAlert = async (alert: AlertCreate): Promise<Alert> => {
    const response = await fetch(getWorkspaceApiUrl(`/alerts/`), {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(alert),
    });
    return handleResponse(response);
};
