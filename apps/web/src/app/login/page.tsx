
"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    alert("Login UI ready! Backend authentication will be connected next.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        <section className="flex flex-col justify-center bg-gradient-to-br from-blue-950 to-blue-700 p-10 text-white sm:p-14">
          <a href="/" className="text-2xl font-extrabold tracking-wide">
            PADEEPZ<span className="text-blue-300">.</span>
          </a>
          <p className="mt-3 text-xs font-semibold tracking-[0.2em] text-blue-200">
            LEARN · GROW · SUCCEED
          </p>
          <h1 className="mt-16 text-4xl font-extrabold leading-tight">
            Welcome Back!
          </h1>
          <p className="mt-5 leading-8 text-blue-100">
            Your academic journey continues here. Sign in to access your
            learning resources and student tools.
          </p>
          <div className="mt-12 rounded-2xl border border-white/20 bg-white/10 p-5">
            <p className="text-3xl">🎓</p>
            <p className="mt-3 font-bold">Your Future Starts Here</p>
            <p className="mt-2 text-sm text-blue-100">
              One platform for your academic needs.
            </p>
          </div>
          <a href="/" className="mt-12 text-sm text-blue-200 hover:text-white">
            ← Back to Home
          </a>
        </section>

        <section className="flex flex-col justify-center p-8 sm:p-14">
          <div>
            <p className="text-sm font-bold text-blue-700">STUDENT PORTAL</p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Sign In
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your account details to continue.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-9 space-y-6">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="student@example.com"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" className="h-4 w-4 accent-blue-700" />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => alert("Password reset will be connected later.")}
                className="font-semibold text-blue-700 hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-700 py-3.5 font-bold text-white shadow-md transition hover:bg-blue-800"
            >
              Sign In →
            </button>
          </form>

          <p className="mt-8 text-center text-xs leading-6 text-slate-400">
            Secure student access · PADEEPZ 2.0
          </p>
        </section>
      </div>
    </main>
  );
}
