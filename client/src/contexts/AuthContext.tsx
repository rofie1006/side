// ELARA 使用者認證 Context
import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem("elara-user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("elara-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("elara-user");
    }
  }, [user]);

  const login = async (email: string, _password: string): Promise<boolean> => {
    // Simulate login — in production, call real API
    await new Promise((r) => setTimeout(r, 800));
    const mockUser: User = {
      id: "user-" + Date.now(),
      name: email.split("@")[0],
      email,
      createdAt: new Date().toISOString(),
    };
    setUser(mockUser);
    return true;
  };

  const register = async (
    name: string,
    email: string,
    _password: string
  ): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 1000));
    const mockUser: User = {
      id: "user-" + Date.now(),
      name,
      email,
      createdAt: new Date().toISOString(),
    };
    setUser(mockUser);
    return true;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{ user, isLoggedIn: !!user, login, register, logout }}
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
