import { API_URL } from "../config/api";
import type {
  LoginPayload,
  RegisterPayload,
  AuthResponse,
  RegisterResponse,
} from "../types/Auth";

export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/sessions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Email ou senha inválidos");
  }

  return response.json();
}

export async function register(
  payload: RegisterPayload,
): Promise<RegisterResponse> {
  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error?.message ?? "Erro ao cadastrar. Verifique os dados.",
    );
  }

  return response.json();
}
