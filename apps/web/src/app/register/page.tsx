
"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    registerNumber: "",
    college: "",
    department: "",
    semester: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Password and Confirm Password do not match!");
      return;
    }

    alert("Registration UI ready! Account creation will work once backend is connected.");
  }

  const inputClass =
    "w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 shadow-xl sm:p-12">
        <a href="/" className="text-2xl font-extrabold text-blue-700">
          PADEEPZ.
        </a>

        <div className="mt-8 text-4xl">🎓</div>

        <h1 className="mt-4 text-3xl font-extrabold text-slate-900">
          Create Student Account
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Register to access your academic resources and student tools.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">Student Name</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required className={inputClass} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Register Number</label>
            <input name="registerNumber" value={form.registerNumber} onChange={handleChange} placeholder="Enter register number" required className={inputClass} />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold">College Name</label>
            <input name="college" value={form.college} onChange={handleChange} placeholder="Enter your college name" required className={inputClass} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Department</label>
            <select name="department" value={form.department} onChange={handleChange} required className={inputClass}>
              <option value="">Select Department</option>
              <option value="CSE">Computer Science (CSE)</option>
              <option value="IT">Information Technology (IT)</option>
              <option value="ECE">Electronics (ECE)</option>
              <option value="EEE">Electrical (EEE)</option>
              <option value="MECH">Mechanical</option>
              <option value="CIVIL">Civil</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Semester</label>
            <select name="semester" value={form.semester} onChange={handleChange} required className={inputClass}>
              <option value="">Select Semester</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <option key={sem} value={sem}>Semester {sem}</option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold">Email Address</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="student@example.com" required className={inputClass} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Create password" minLength={8} required className={inputClass} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Confirm Password</label>
            <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm password" minLength={8} required className={inputClass} />
          </div>

          <div className="sm:col-span-2">
            <button type="submit" className="w-full rounded-xl bg-blue-700 py-3.5 font-bold text-white shadow-md transition hover:bg-blue-800">
              Create Account →
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <a href="/login" className="font-bold text-blue-700 hover:underline">
            Sign In
          </a>
        </p>

        <p className="mt-8 text-center text-xs text-slate-400">
          PADEEPZ 2.0 · Student Portal
        </p>
      </div>
    </main>
  );
}
