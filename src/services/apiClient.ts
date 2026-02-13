const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

const getAuthToken = () => {
  return localStorage.getItem("access_token"); // Consistent token key
};

const getWorkspaceSlug = () => {
    const slug = localStorage.getItem("workspace_slug");
    if (!slug) {
        throw new Error("Workspace slug not found in local storage.");
    }
    return slug;
}

const getWorkspaceApiUrl = (path: string) => {
    const slug = getWorkspaceSlug();
    return `${API_URL}/${slug}${path}`;
}

const authHeaders = (contentType = "application/json") => {
  const token = getAuthToken();
  const headers: HeadersInit = {
    "Content-Type": contentType,
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(errorData.detail || errorData.message || "Something went wrong.");
  }
  return response.json();
};

export { API_URL, authHeaders, handleResponse, getWorkspaceApiUrl };
