
"use client";

import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email address.");
      return;
    }

    alert("Password reset feature will be available once backend is connected.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <a href="/" className="text-xl font-extrabold text-blue-700">
          PADEEPZ.
        </a>

        <div className="mt-10 text-4xl">🔐</div>

        <h1 className="mt-5 text-3xl font-bold text-slate-900">
          Forgot Password?
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          Don't worry! Enter your registered email address. We'll help you
          reset your password once the account service is connected.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Reset Password →
          </button>
        </form>

        <a
          href="/login"
          className="mt-6 block text-center text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Back to Sign In
        </a>

        <p className="mt-10 text-center text-xs text-slate-400">
          PADEEPZ 2.0 · Student Portal
        </p>
      </div>
    </main>
  );
}
