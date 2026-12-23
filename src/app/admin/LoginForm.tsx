"use client";
import { useActionState } from "react";
import { login, type LoginState } from "./actions";

export function LoginForm() {
  const [s, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="card mx-auto mt-24 w-full max-w-sm space-y-4 p-8">
      <h1 className="display text-3xl">Admin</h1>
      <label className="block"><span className="mono">Password</span><input name="password" type="password" required autoFocus autoComplete="current-password" className="field mt-2" /></label>
      {s.error && <p role="alert" className="text-sm text-red-500">{s.error === "locked" ? "Too many attempts. Try again in 10 minutes." : "Wrong password."}</p>}
      <button className="btn btn-accent w-full" disabled={pending}>{pending ? "…" : "Sign in"}</button>
    </form>
  );
}
