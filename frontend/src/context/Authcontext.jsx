import React, {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import { clearAuth, getAuth, setAuth } from "../utils/storage";

// 1. Create context
const AuthContext = createContext(undefined);

// 2. Provider component
export const AuthProvider = ({ children }) => {
  const existingAuth = getAuth() || {};

  const [token, setToken] = useState(existingAuth.token ?? null);
  const [user, setUser] = useState(existingAuth.user ?? null);

  const isAuthenticated = !!token;

  const login = ({ token, user }) => {
    setToken(token);
    setUser(user);
    setAuth({ token, user });
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    clearAuth();
  };

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated,
      login,
      logout,
    }),
    [token, user, isAuthenticated]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Custom hook
export const Auth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
