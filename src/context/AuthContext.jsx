import { createContext, useContext, useMemo, useState } from "react";
import { clearStorage, readStorage, writeStorage } from "../services/storage";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage("user", null));
  function login(username, password) {
    if (username.trim() === "admin" && password === "admin123") {
      const account = { username: "admin", name: "Administrator", role: "Admin" };
      setUser(account); writeStorage("user", account); return true;
    }
    return false;
  }
  function logout() { setUser(null); clearStorage("user"); }
  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
