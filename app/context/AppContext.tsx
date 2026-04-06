import React, { createContext, useContext, useState } from 'react';

export type RoleType =
  | 'Super Admin'
  | 'College Admin'
  | 'HOD'
  | 'Faculty & Staff'
  | 'Exam Cell'
  | 'Finance'
  | 'Placement Cell'
  | 'Librarian'
  | 'Warden'
  | 'Driver'
  | 'Student'
  | 'Parent';

export type Theme = 'dark' | 'light';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
  currentRole: RoleType | null;
  setCurrentRole: (role: RoleType) => void;
  isLoggedIn: boolean;
  login: (role: RoleType) => void;
  logout: () => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [currentRole, setCurrentRole] = useState<RoleType | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const isDark = theme === 'dark';

  const login = (role: RoleType) => {
    setCurrentRole(role);
    setIsLoggedIn(true);
  };

  const logout = () => {
    setCurrentRole(null);
    setIsLoggedIn(false);
  };

  const toggleSidebar = () => setSidebarCollapsed(prev => !prev);

  return (
    <AppContext.Provider value={{
      theme, toggleTheme, isDark,
      currentRole, setCurrentRole,
      isLoggedIn, login, logout,
      sidebarCollapsed, toggleSidebar
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
