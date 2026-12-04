import { useState, useEffect } from "react";

/**
 * useState that is mirrored to localStorage.
 * - Lazy initializer reads storage once (no render loops).
 * - Effect writes only when the key/value changes.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage may be unavailable (private mode / quota) */
    }
  }, [key, value]);

  return [value, setValue];
}
