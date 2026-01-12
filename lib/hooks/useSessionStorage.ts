import { useState, useEffect } from 'react';

export function useSessionStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T) => void] {
  // State to track if we've mounted on the client
  const [isMounted, setIsMounted] = useState(false);

  // Get from session storage then parse stored json or return initialValue
  const readValue = (): T => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.sessionStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading sessionStorage key "${key}":`, error);
      return initialValue;
    }
  };

  // Always start with initialValue to match SSR
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  // Return a wrapped version of useState's setter function that persists the new value to sessionStorage
  const setValue = (value: T) => {
    if (typeof window === 'undefined') {
      console.warn(
        `Tried setting sessionStorage key "${key}" even though environment is not a client`
      );
      return;
    }

    try {
      // Save to state
      setStoredValue(value);
      // Save to session storage
      window.sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Error setting sessionStorage key "${key}":`, error);
    }
  };

  // Initialize value from session storage after mount
  useEffect(() => {
    setIsMounted(true);
    const value = readValue();
    setStoredValue(value);
  }, []);

  return [storedValue, setValue];
}
