import type { ReactNode } from 'react';

interface RenderStateProps<T> {
  data: T | null | undefined;
  isLoading?: boolean;
  error?: Error | string | null;
  loading?: ReactNode;
  empty?: ReactNode;
  errorView?: (error: Error | string) => ReactNode;
  children: (data: T) => ReactNode;
}

export const RenderState = <T,>({
  data,
  isLoading = false,
  error = null,
  loading = <div>Loading...</div>,
  empty = <div>No data available</div>,
  errorView = (currentError) => <div>{String(currentError)}</div>,
  children,
}: RenderStateProps<T>) => {
  if (isLoading) {
    return <>{loading}</>;
  }

  if (error) {
    return <>{errorView(error)}</>;
  }

  if (data === null || data === undefined) {
    return <>{empty}</>;
  }

  return <>{children(data)}</>;
};
