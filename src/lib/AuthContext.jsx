
import { createContext, useContext } from "react";

const AuthContext = createContext(null);

const localAuth = {
  user: null,
  isAuthenticated: false,
  isLoadingAuth: false,
  authError: null,

  refresh: async () => null,

  logout: () => {
    // No authentication in local static development.
  },

  navigateToLogin: () => {
    // No login system in local static development.
  },
};

export function AuthProvider({ children }) {
  return (
    <AuthContext.Provider value={localAuth}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used within <AuthProvider>");
  }

  return ctx;
}
