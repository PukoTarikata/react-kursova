import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const storedUsersKey = "course-app-users";
const storedSessionKey = "course-app-session";

function readStoredValue(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readStoredValue(storedUsersKey, []));
  const [currentUser, setCurrentUser] = useState(() =>
    readStoredValue(storedSessionKey, null)
  );

  function register(formData) {
    const emailExists = users.some(
      (user) => user.email.toLowerCase() === formData.email.toLowerCase()
    );

    if (emailExists) {
      return { ok: false, message: "This email is already registered." };
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password
    };

    const nextUsers = [...users, newUser];
    setUsers(nextUsers);
    localStorage.setItem(storedUsersKey, JSON.stringify(nextUsers));

    const session = { id: newUser.id, name: newUser.name, email: newUser.email };
    setCurrentUser(session);
    localStorage.setItem(storedSessionKey, JSON.stringify(session));

    return { ok: true };
  }

  function login(formData) {
    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() === formData.email.toLowerCase() &&
        user.password === formData.password
    );

    if (!foundUser) {
      return { ok: false, message: "Wrong email or password." };
    }

    const session = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email
    };

    setCurrentUser(session);
    localStorage.setItem(storedSessionKey, JSON.stringify(session));
    return { ok: true };
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem(storedSessionKey);
  }

  const value = useMemo(
    () => ({ currentUser, isAuthenticated: Boolean(currentUser), login, logout, register }),
    [currentUser, users]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
