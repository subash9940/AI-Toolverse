import { createContext, useContext, useMemo } from 'react';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { useBookmarks } from '../hooks/useBookmarks';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const themeState = useTheme();
  const toastState = useToast();
  const bookmarkState = useBookmarks(toastState.showToast);

  const value = useMemo(
    () => ({
      ...themeState,
      ...toastState,
      ...bookmarkState,
    }),
    [themeState, toastState, bookmarkState]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
