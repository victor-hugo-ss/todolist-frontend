import { useState } from "react";
import * as authService from "../services/authService";
import type { LoginPayload, RegisterPayload } from "../types/Auth";

export function useAuth() {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem("token");
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function login(payload: LoginPayload) {
    setError(null);
    setLoading(true);

    try {
      const data = await authService.login(payload);
      localStorage.setItem("token", data.token);
      setToken(data.token);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }

  async function register(payload: RegisterPayload) {
    setError(null);
    setLoading(true);

    try {
      const data = await authService.register(payload);
      localStorage.setItem("token", data.token);
      setToken(data.token);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return { token, error, loading, login, register, logout };
}
