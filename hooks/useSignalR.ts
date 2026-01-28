'use client';

import { useEffect, useState } from 'react';
import type { RealtimeUpdate } from '@/types/api';
import { realtimeService } from '@/services/realtime.service';

export function useSignalR() {
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<RealtimeUpdate | null>(null);

  useEffect(() => {
    realtimeService.connect();
    setIsConnected(true);

    const unsubscribe = realtimeService.onUpdate((update) => {
      setLastUpdate(update);
    });

    return () => {
      unsubscribe();
      realtimeService.disconnect();
      setIsConnected(false);
    };
  }, []);

  return {
    isConnected,
    lastUpdate,
  };
}
