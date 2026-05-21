import { useMemo, useCallback, memo } from 'react';

// Custom hook for memoized expensive calculations
export const useMemoizedValue = <T>(factory: () => T, deps: any[]): T => {
  return useMemo(factory, deps);
};

// Custom hook for memoized callbacks
export const useMemoizedCallback = <T extends (...args: any[]) => any>(
  callback: T,
  deps: any[]
): T => {
  return useCallback(callback, deps);
};

// Higher-order component for memoizing components
export const withMemo = <P extends object>(Component: React.ComponentType<P>) => {
  return memo(Component, (prevProps, nextProps) => {
    // Custom comparison logic can be added here
    return JSON.stringify(prevProps) === JSON.stringify(nextProps);
  });
};

// Utility for deep comparison (simple implementation)
export const deepEqual = (obj1: any, obj2: any): boolean => {
  return JSON.stringify(obj1) === JSON.stringify(obj2);
};

// Utility for shallow comparison
export const shallowEqual = (obj1: any, obj2: any): boolean => {
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;

  for (const key of keys1) {
    if (obj1[key] !== obj2[key]) return false;
  }

  return true;
};

// Debounce utility
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle utility
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean = false;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};
