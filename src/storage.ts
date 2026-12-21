import { useState, useEffect } from 'react';

export function useLocalData<T>(key: string, initial: () => T) {
  const [data, setData] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw) as T;
    } catch {
      /* Storage may be blocked */
    }
    return initial();
  });
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }, [data, key]);
  return { data, setData, temporary };
}
