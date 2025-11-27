import { useEffect, useRef, useState } from 'react';

export function usePolling<T>(
  fetchFn: () => Promise<T>,
  interval: number = 3000,
  shouldPoll: boolean = true
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const intervalRef = useRef<number>();

  useEffect(() => {
    if (!shouldPoll) {
      setLoading(false);
      return;
    }

    const poll = async () => {
      try {
        const result = await fetchFn();
        setData(result);
        setError(null);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    // Initial fetch
    poll();

    // Set up polling interval
    intervalRef.current = window.setInterval(poll, interval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [fetchFn, interval, shouldPoll]);

  return { data, loading, error };
}
