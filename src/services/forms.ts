import { Form, FormSubmission, AlertCreate } from "@/types";
import { authHeaders, handleResponse, getWorkspaceApiUrl } from "./apiClient";

export const getForms = async (): Promise<Form[]> => {
  const response = await fetch(getWorkspaceApiUrl(`/forms/`), {
    headers: authHeaders(),
  });
  return handleResponse(response);
};

export const createForm = async (form: Partial<Form>): Promise<Form> => {
  const response = await fetch(getWorkspaceApiUrl(`/forms/`), {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(form),
  });
  return handleResponse(response);
};

export const completeFormSubmission = async (submissionId: string): Promise<any> => {
  const response = await fetch(getWorkspaceApiUrl(`/forms/submissions/${submissionId}/complete`), {
    method: "PATCH",
    headers: authHeaders(),
  });
  return handleResponse(response);
};

export const getFormSubmissions = async (): Promise<FormSubmission[]> => {
    const response = await fetch(getWorkspaceApiUrl(`/forms/submissions`), {
        headers: authHeaders(),
    });
    return handleResponse(response);
};
