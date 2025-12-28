// Function our custom hook will perform

import { useEffect, useMemo } from "react";
import io, { Socket } from "socket.io-client";

export const useSocket = (serverUrl: string): Socket => {
  // Create socket connection
  const socket = useMemo(
    () => io(serverUrl, { transports: ["websocket"] }),
    [serverUrl]
  );

  // Clean up on unmount

  useEffect(() => {
    return () => {
      socket.disconnect();
    };
  }, [socket]);

  return socket;
};
