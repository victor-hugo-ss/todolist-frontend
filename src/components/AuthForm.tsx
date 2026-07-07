import { useState } from "react";
import type { LoginPayload, RegisterPayload } from "../types/Auth";

interface AuthFormProps {
  onLogin: (payload: LoginPayload) => Promise<void>;
  onRegister: (payload: RegisterPayload) => Promise<void>;
  loading: boolean;
  error: string | null;
}

export function AuthForm({
  onLogin,
  onRegister,
  loading,
  error,
}: AuthFormProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (isRegistering) {
      await onRegister({ name, email, password });
    } else {
      await onLogin({ email, password });
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-8">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white rounded-lg shadow p-6 space-y-4"
      >
        <h1 className="text-2xl font-bold text-gray-800">
          {isRegistering ? "Cadastrar" : "Login"}
        </h1>

        {isRegistering && (
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nome</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>
        )}

        <div>
          <label className="block text-sm text-gray-600 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Senha</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={isRegistering ? 6 : undefined}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white rounded py-2 hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Enviando..." : isRegistering ? "Cadastrar" : "Entrar"}
        </button>

        <p className="text-sm text-gray-500 text-center">
          {isRegistering ? "Já tem conta? " : "Não tem conta? "}
          <button
            type="button"
            onClick={() => setIsRegistering((prev) => !prev)}
            className="text-blue-600 hover:text-blue-700 underline cursor-pointer"
          >
            {isRegistering ? "Fazer login" : "Cadastre-se"}
          </button>
        </p>
      </form>
    </div>
  );
}
