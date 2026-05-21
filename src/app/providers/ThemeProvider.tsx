import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { getTheme } from '@/styles/theme/muiTheme';
import { useThemeContext } from '@/styles/theme/ThemeContext';

const InnerThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { darkMode } = useThemeContext();
  const theme = getTheme(darkMode);

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return <InnerThemeProvider>{children}</InnerThemeProvider>;
};
