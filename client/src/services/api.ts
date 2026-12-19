const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Common API request function
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
        data?.message ||
        "Something went wrong. Please try again."
    );
  }

  return data as T;
}

// Types
export interface DashboardUser {
  _id: string;
  username: string;
  displayName: string;
  email?: string;
}

export interface NearbyUser {
  _id?: string;
  username?: string;
  displayName?: string;
}

export interface DashboardRoom {
  _id?: string;
  name?: string;
  title?: string;
  isActive?: boolean;
}

// AUTH APIs
export function loginUser(email: string, password: string) {
  return apiRequest<{ user: DashboardUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      identifier: email.trim().toLowerCase(),
      password,
    }),
  });
}

export function registerUser(
  username: string,
  email: string,
  password: string,
  displayName: string
) {
  return apiRequest<{ user: DashboardUser }>("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      username: username.trim().toLowerCase(),
      email: email.trim().toLowerCase(),
      password,
      displayName: displayName.trim(),
    }),
  });
}

export function logoutUser() {
  return apiRequest<void>("/auth/logout", {
    method: "POST",
  });
}

// DASHBOARD APIs
export function getCurrentUser() {
  return apiRequest<{ user: DashboardUser }>("/users/me");
}

export function getNearbyUsers() {
  return apiRequest<{
    radiusMeters: number;
    users: NearbyUser[];
  }>("/nearby");
}

export function getActiveRooms() {
  return apiRequest<{ rooms: DashboardRoom[] }>("/rooms");
}

export function getBackendHealth() {
  return apiRequest<{
    status: string;
    db?: string;
  }>("/health");
}
export interface Room {
  id: string;
  name: string;
  hostId?: string;
  maxParticipants: number;
  participantCount?: number;
  isMember?: boolean;
  distanceMeters?: number;
  participants?: {
    id: string;
    username: string;
    displayName: string;
  }[];
}

export function getRooms() {
  return apiRequest<{ rooms: Room[] }>("/rooms");
}

export function createRoom(name: string, maxParticipants: number) {
  return apiRequest<{ room: Room }>("/rooms", {
    method: "POST",
    body: JSON.stringify({ name, maxParticipants }),
  });
}

export function joinRoom(roomId: string) {
  return apiRequest<{ room: Room }>(`/rooms/${roomId}/join`, {
    method: "POST",
  });
}

export function leaveRoom(roomId: string) {
  return apiRequest<void>(`/rooms/${roomId}/leave`, {
    method: "POST",
  });
}