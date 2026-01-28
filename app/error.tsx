'use client';

import { useEffect } from 'react';
import { ErrorState } from '@/components/feedback/ErrorState';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[novasign] Error:', error);
  }, [error]);

  return (
    <div className="flex h-screen items-center justify-center">
      <ErrorState
        title="Something went wrong"
        message={error.message || 'An unexpected error occurred'}
        onRetry={reset}
      />
    </div>
  );
}
