import { useSyncExternalStore, useCallback, useMemo } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const storageKey = key.startsWith("goloria:") ? key : `goloria:${key}`;

  const subscribe = useCallback((callback: () => void) => {
    window.addEventListener("storage", callback);
    window.addEventListener("local-storage", callback);
    return () => {
      window.removeEventListener("storage", callback);
      window.removeEventListener("local-storage", callback);
    };
  }, []);

  const getSnapshot = () => window.localStorage.getItem(storageKey);
  
  const serverValue = JSON.stringify(initialValue);
  const getServerSnapshot = () => serverValue;

  const storeValue = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const parsedValue = useMemo(() => {
    if (storeValue === null) return initialValue;
    try {
      return JSON.parse(storeValue) as T;
    } catch {
      return initialValue;
    }
  }, [storeValue, initialValue]);

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(parsedValue) : value;
      window.localStorage.setItem(storageKey, JSON.stringify(valueToStore));
      window.dispatchEvent(new Event("local-storage"));
    } catch (error) {
      console.warn(`Error setting localStorage key "${storageKey}":`, error);
    }
  }, [storageKey, parsedValue]);

  return [parsedValue, setValue] as const;
}
