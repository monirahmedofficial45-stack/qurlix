"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Account created! Please check your email to verify.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050816] px-6">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#171B29] p-8 shadow-2xl">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-green-400">Qurlix</h1>

          <h2 className="mt-4 text-3xl font-bold text-white">
            Create Your Account
          </h2>

          <p className="mt-3 leading-7 text-gray-400">
            Start your{" "}
            <span className="font-semibold text-green-400">
              3-Day Free Trial
            </span>{" "}
            and create smart short links, QR codes, and real-time analytics.
          </p>

          <p className="mt-2 text-sm text-gray-500">
            No credit card required.
          </p>
        </div>

        <form onSubmit={handleRegister} className="mt-8 space-y-5">
          <input
            type="text"
            placeholder="👤 Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            className="w-full rounded-xl border border-white/10 bg-[#0F1320] p-4 text-white outline-none transition placeholder:text-gray-500 focus:border-green-500"
          />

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
            minLength={6}
            className="w-full rounded-xl border border-white/10 bg-[#0F1320] p-4 text-white outline-none transition placeholder:text-gray-500 focus:border-green-500"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-green-500 py-4 text-lg font-bold text-black transition hover:bg-green-400"
          >
            Create Free Account
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-400">Already have an account?</p>

          <a
            href="/login"
            className="mt-2 inline-block font-semibold text-green-400 hover:text-green-300"
          >
            Sign In
          </a>
        </div>
      </div>
    </main>
  );
}