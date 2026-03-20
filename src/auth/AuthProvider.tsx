import { getToken, removeToken, setToken } from "@/utils/storage";
import { AuthContext } from "./AuthContext";
import { useState } from "react";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setAuthToken] = useState<string | null>(getToken());

  function login(token: string) {
    setToken(token);
    setAuthToken(token);
  }

  function logout() {
    removeToken();
    setAuthToken(null);
  }

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
