import { createContext, useContext, useEffect, useState, useCallback } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

const ROLE_STORAGE_KEY = "jobsphere_role";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(() => localStorage.getItem(ROLE_STORAGE_KEY) || null);
  const [loading, setLoading] = useState(true);

  const checkSession = useCallback(async (hintRole) => {
    const targetRole = hintRole || localStorage.getItem(ROLE_STORAGE_KEY);
    if (!targetRole) {
      // Fallback: check if user has a Google OAuth cookie session
      try {
        const { data } = await api.get("/user/me");
        if (data && data._id) {
          setUser(data);
          setRole("seeker");
          localStorage.setItem(ROLE_STORAGE_KEY, "seeker");
          setLoading(false);
          return;
        }
      } catch {
        // Not logged in
      }
      setUser(null);
      setRole(null);
      setLoading(false);
      return;
    }

    try {
      let endpoint = "/user/me";
      if (targetRole === "recruiter") endpoint = "/recruiter/me";
      if (targetRole === "admin") endpoint = "/admin/meadmin";

      const { data } = await api.get(endpoint);
      if (data && data._id) {
        setUser(data);
        setRole(targetRole);
        localStorage.setItem(ROLE_STORAGE_KEY, targetRole);
      } else {
        setUser(null);
        setRole(null);
        localStorage.removeItem(ROLE_STORAGE_KEY);
      }
    } catch {
      setUser(null);
      setRole(null);
      localStorage.removeItem(ROLE_STORAGE_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const loginSuccess = (userData, userRole) => {
    setUser(userData);
    setRole(userRole);
    localStorage.setItem(ROLE_STORAGE_KEY, userRole);
  };

  const logout = async () => {
    try {
      if (role === "recruiter") {
        await api.get("/recruiter/logout");
      } else {
        await api.get("/user/logout");
      }
    } catch {
      // Clear local state regardless
    } finally {
      setUser(null);
      setRole(null);
      localStorage.removeItem(ROLE_STORAGE_KEY);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        loading,
        isAuthenticated: !!user,
        loginSuccess,
        logout,
        refreshSession: checkSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
