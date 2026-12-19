import { io, Socket } from "socket.io-client";

const SOCKET_URL =
  import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(SOCKET_URL, {
      withCredentials: true,
      autoConnect: false,
      transports: ["websocket", "polling"],
    });

    socket.on("connect", () => {
      console.log("ProxiSpeak Socket Connected:", socket?.id);
    });

    socket.on("connect_error", (error) => {
      console.error("Socket Connection Error:", error.message);
    });

    socket.on("disconnect", (reason) => {
      console.log("Socket Disconnected:", reason);
    });

    socket.on("call:incoming", (data) => {
      console.log("INCOMING CALL RECEIVED:", data);
    });
  }

  return socket;
}

export function connectSocket() {
  const instance = getSocket();

  if (!instance.connected) {
    instance.connect();
  }

  return instance;
}

export function disconnectSocket() {
  socket?.disconnect();
}