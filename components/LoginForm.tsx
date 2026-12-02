"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mx-auto mt-10 max-w-sm space-y-4 rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-2xl font-bold">Admin login</h1>
      <input
        type="email" name="email" required autoFocus defaultValue={state?.email} autoComplete="username" placeholder="Email"
        className="w-full rounded-lg border border-slate-300 px-3 py-2"
      />
      <input
        type="password" name="password" required autoComplete="current-password" placeholder="Password"
        className="w-full rounded-lg border border-slate-300 px-3 py-2"
      />
      {state && <p className="text-sm text-red-600">{state.error}</p>}
      <button disabled={pending} className="w-full rounded-lg bg-primary-600 py-2 font-semibold text-white disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
