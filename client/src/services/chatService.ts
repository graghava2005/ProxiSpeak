const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}/chat${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(
      response.status === 401
        ? "Please login first."
        : "Unable to load chat data."
    );
  }

  return response.json();
}

export const chatService = {
  getMe: () => request<any>("/me"),

  getUsers: (query = "") =>
    request<any>(`/users?q=${encodeURIComponent(query)}`),

  getConversations: () =>
    request<any>("/conversations"),

  getGlobalMessages: () =>
    request<any>("/global"),

  getPrivateMessages: (userId: string) =>
    request<any>(`/private/${userId}`),
};