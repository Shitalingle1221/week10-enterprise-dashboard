import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type ThemeMode = 'light' | 'dark' | 'system';

interface UIState {
  theme: ThemeMode;
  sidebarOpen: boolean;
  performancePanelOpen: boolean;
}

const initialState: UIState = {
  theme: 'light',
  sidebarOpen: true,
  performancePanelOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    togglePerformancePanel: (state) => {
      state.performancePanelOpen = !state.performancePanelOpen;
    },
  },
});

export const { setTheme, toggleSidebar, setSidebarOpen, togglePerformancePanel } = uiSlice.actions;

export default uiSlice.reducer;
