export interface User {
  name: string;
  email: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

const AUTH_STORAGE_KEY = "cva-auth";

export function setSession(session: LoginResponse) {
  sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}

export function getSession(): LoginResponse | null {
  if (typeof window === "undefined") return null;

  const raw = sessionStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as LoginResponse;
  } catch {
    return null;
  }
}

export function clearSession() {
  sessionStorage.removeItem(AUTH_STORAGE_KEY);
}
