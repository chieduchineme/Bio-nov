'use client';

import { useEffect, useState } from 'react';
import type { WebSocketMessage } from '@/types/api';
import { realtimeService } from '@/services/realtime.service';

export function useWebSocket() {
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<WebSocketMessage | null>(null);

  useEffect(() => {
    realtimeService.connect();
    setIsConnected(true);

    const unsubscribe = realtimeService.onMessage((message) => {
      setLastMessage(message);
    });

    return () => {
      unsubscribe();
      realtimeService.disconnect();
      setIsConnected(false);
    };
  }, []);

  const send = (message: WebSocketMessage) => {
    realtimeService.send(message);
  };

  return {
    isConnected,
    lastMessage,
    send,
  };
}
