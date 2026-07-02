"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Login successful!");
    window.location.href = "/dashboard";
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050816] px-6">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#171B29] p-8 shadow-2xl">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-green-400">Qurlix</h1>

          <h2 className="mt-4 text-3xl font-bold text-white">
            Welcome Back
          </h2>

          <p className="mt-3 text-gray-400">
            Login to your Qurlix account and manage your smart links.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <input
            type="email"
            placeholder="📧 Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl border border-white/10 bg-[#0F1320] p-4 text-white outline-none transition placeholder:text-gray-500 focus:border-green-500"
          />

          <input
            type="password"
            placeholder="🔒 Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-xl border border-white/10 bg-[#0F1320] p-4 text-white outline-none transition placeholder:text-gray-500 focus:border-green-500"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-green-500 py-4 text-lg font-bold text-black transition hover:bg-green-400"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-400">Don&apos;t have an account?</p>

          <a
            href="/register"
            className="mt-2 inline-block font-semibold text-green-400 hover:text-green-300"
          >
            Create Account
          </a>
        </div>
      </div>
    </main>
  );
}