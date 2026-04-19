import { useEffect, useState } from 'react';

export function useDeferredReady(ms = 400) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ms);
    return () => window.clearTimeout(t);
  }, [ms]);

  return ready;
}
