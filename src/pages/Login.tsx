import { useState } from "react";
import { useAuth } from "../libs/hooks/useAuth";

export function Login() {
  const {
    login,
    register,
    isAuthPending,
  } = useAuth();

  const [email, setEmail] =
    useState("");
  const [password, setPassword] =
    useState("");

  const handleLogin = async () => {
    await login({
      email,
      password,
    });
    window.location.replace("/");
  };

  const handleRegister = async () => {
    await register({
      email,
      password,
    });
    window.location.replace("/");
  };

  return (
    <section className="auth-card">
      <h1>Login or register</h1>
      <form className="auth-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => {
            setEmail(
              event.target.value,
            );
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => {
            setPassword(
              event.target.value,
            );
          }}
        />
        <div>
          <button
            className="btn btn-primary"
            type="button"
            onClick={handleLogin}
            disabled={isAuthPending}
          >
            Login
          </button>
          <button
            className="btn btn-ghost"
            type="button"
            onClick={handleRegister}
            disabled={isAuthPending}
          >
            Register
          </button>
        </div>
      </form>
    </section>
  );
}
