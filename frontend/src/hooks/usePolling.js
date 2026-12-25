import { useEffect, useState } from 'react';
import { api } from '../api';

export function usePolling(path, interval = 5000) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true; // ignore responses after leaving the page
    const load = () =>
      api(path)
        .then((result) => { if (active) { setData(result); setError(''); } })
        .catch((err) => { if (active) setError(err.message); });

    load();
    const timer = setInterval(load, interval);
    return () => { active = false; clearInterval(timer); };
  }, [path, interval]);

  return { data, error };
}