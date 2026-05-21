import { ReduxProvider } from './ReduxProvider';
import { QueryProvider } from './QueryProvider';
import { ThemeProvider } from './ThemeProvider';
import { ThemeContextProvider } from '@/styles/theme/ThemeContext';

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeContextProvider>
      <ReduxProvider>
        <ThemeProvider>
          <QueryProvider>{children}</QueryProvider>
        </ThemeProvider>
      </ReduxProvider>
    </ThemeContextProvider>
  );
};
