"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/Button";
import { useAuth } from "@/hooks/useAuth";

export function LoginForm() {
  const { user, login, continueAsGuest, logout } = useAuth();
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login(name.trim() || "TechBazaar Member");
  }

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-200">
          Account
        </p>
        <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">
          Fast mock login for a smoother shopping flow.
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-400">
          This demo stores a lightweight user profile in localStorage. No backend
          credentials are required.
        </p>
      </div>

      <div className="rounded-md border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20">
        {user ? (
          <div>
            <p className="text-sm text-slate-400">Signed in as</p>
            <h2 className="mt-2 text-2xl font-black text-white">{user.name}</h2>
            <p className="mt-2 text-sm capitalize text-teal-200">{user.mode} mode</p>
            <Button onClick={logout} variant="secondary" className="mt-6 w-full">
              Sign out
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2 className="text-2xl font-black text-white">Welcome back</h2>
            <label className="mt-6 block">
              <span className="text-sm font-semibold text-slate-300">Name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Alex Morgan"
                className="mt-2 h-12 w-full rounded-md border border-white/10 bg-slate-950 px-4 text-white outline-none placeholder:text-slate-600 focus:border-teal-200/60"
              />
            </label>
            <Button type="submit" className="mt-6 w-full">
              Login
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={continueAsGuest}
              className="mt-3 w-full"
            >
              Continue as guest
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
