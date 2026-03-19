import { createContext, useContext, useEffect, useState } from "react";
import { useAuth as useClerkAuth, useUser } from "@clerk/react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const clerkAuth = useClerkAuth();
  const { user: clerkUser, isLoaded: clerkLoaded } = useUser();
  
  const [user, setUser] = useState(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [loading, setLoading] = useState(true);

  // Bootstrap: determine if user is authenticated (Admin or Clerk citizen)
  useEffect(() => {
    const bootstrapAuth = async () => {
      if (!clerkLoaded) {
        setLoading(true);
        return;
      }

      setLoading(true);

      // 1) Restore admin session first
      const adminToken = localStorage.getItem("admin_token");
      if (adminToken) {
        try {
          const res = await api.get("/auth/me", {
            headers: { Authorization: `Bearer ${adminToken}` },
          });
          setUser(res.data);
          setIsAdminMode(true);
          setLoading(false);
          return;
        } catch {
          localStorage.removeItem("admin_token");
        }
      }

      // 2) Clerk session: sync to backend and store citizen JWT
      if (clerkUser && clerkAuth?.sessionId) {
        try {
          const res = await api.post("/auth/clerk-sync", {
            clerk_id: clerkUser.id,
            email: clerkUser.primaryEmailAddress?.emailAddress,
            name: clerkUser.fullName || clerkUser.username || "Citizen",
          });
          const { token, user: syncedUser } = res.data;
          if (token) {
            localStorage.setItem("user_token", token);
          }
          setUser(syncedUser || {
            id: clerkUser.id,
            name: clerkUser.fullName || clerkUser.username || "Citizen",
            email: clerkUser.primaryEmailAddress?.emailAddress,
            role: "citizen",
          });
          setIsAdminMode(false);
          setLoading(false);
          return;
        } catch {
          localStorage.removeItem("user_token");
          setUser({
            id: clerkUser.id,
            name: clerkUser.fullName || clerkUser.username || "Citizen",
            email: clerkUser.primaryEmailAddress?.emailAddress,
            role: "citizen",
          });
          setIsAdminMode(false);
          setLoading(false);
          return;
        }
      }

      // 3) Restore backend citizen token session (fallback)
      const userToken = localStorage.getItem("user_token");
      if (userToken) {
        try {
          const res = await api.get("/auth/me", {
            headers: { Authorization: `Bearer ${userToken}` },
          });
          setUser(res.data);
          setIsAdminMode(false);
          setLoading(false);
          return;
        } catch {
          localStorage.removeItem("user_token");
        }
      }

      setUser(null);
      setIsAdminMode(false);
      setLoading(false);
    };

    bootstrapAuth();
  }, [clerkLoaded, clerkUser?.id, clerkAuth?.sessionId]);

  // Admin login (local, fixed credentials)
  const adminLogin = async (email, password) => {
    try {
      const res = await api.post("/auth/admin/login", { email, password });
      const { token, user: adminUser } = res.data;
      localStorage.removeItem("user_token");
      localStorage.setItem("admin_token", token);
      setUser(adminUser);
      setIsAdminMode(true);
      return adminUser;
    } catch (err) {
      throw err;
    }
  };

  // Admin logout
  const adminLogout = () => {
    localStorage.removeItem("admin_token");
    setUser(null);
    setIsAdminMode(false);
  };

  // Logout (Clerk or Admin)
  const logout = async () => {
    if (isAdminMode) {
      adminLogout();
    } else {
      localStorage.removeItem("user_token");
      await clerkAuth.signOut();
      setUser(null);
      setIsAdminMode(false);
    }
  };

  const value = {
    user,
    loading,
    isAdminMode,
    adminLogin,
    logout,
    clerkAuth,
    clerkUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
