
"use client";

import { useState } from "react";

const results = [
  { subject: "Engineering Mathematics", code: "MA3151", grade: "A", credits: 4, status: "Pass" },
  { subject: "Programming in C", code: "CS3251", grade: "A+", credits: 3, status: "Pass" },
  { subject: "Database Management Systems", code: "CS3491", grade: "B+", credits: 3, status: "Pass" },
  { subject: "Operating Systems", code: "CS3501", grade: "A", credits: 4, status: "Pass" },
  { subject: "Engineering Physics", code: "PH3151", grade: "O", credits: 3, status: "Pass" },
];

export default function ResultsPage() {
  const [semester, setSemester] = useState("Semester 1");

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="/" className="text-2xl font-extrabold text-blue-900">
            PADEEPZ<span className="text-blue-600">.</span>
          </a>
          <a href="/dashboard" className="font-semibold text-blue-700">
            ← Dashboard
          </a>
        </div>
      </header>

      <section className="bg-gradient-to-r from-green-950 to-green-700 px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-widest text-green-200">
            ACADEMIC PERFORMANCE
          </p>
          <h1 className="mt-3 text-4xl font-extrabold">My Results</h1>
          <p className="mt-4 text-green-100">
            View your semester-wise academic performance and grades.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <label className="font-bold text-slate-900">
            Select Semester
          </label>
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="mt-3 w-full rounded-xl border px-4 py-3 md:w-72"
          >
            {Array.from({ length: 8 }, (_, i) => (
              <option key={i + 1} value={`Semester ${i + 1}`}>
                Semester {i + 1}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <article className="rounded-2xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Semester</p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              {semester.replace("Semester ", "S")}
            </h2>
          </article>
          <article className="rounded-2xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">GPA</p>
            <h2 className="mt-2 text-2xl font-extrabold text-green-700">
              8.50
            </h2>
          </article>
          <article className="rounded-2xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Result Status</p>
            <h2 className="mt-2 text-2xl font-extrabold text-green-700">
              Pass
            </h2>
          </article>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border bg-white shadow-sm">
          <div className="border-b p-5">
            <h2 className="text-xl font-extrabold text-slate-900">
              Subject-wise Results
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {semester} academic performance
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-5 py-4">Subject</th>
                  <th className="px-5 py-4">Code</th>
                  <th className="px-5 py-4">Credits</th>
                  <th className="px-5 py-4">Grade</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {results.map((item) => (
                  <tr key={item.code} className="border-t">
                    <td className="px-5 py-4 font-semibold text-slate-900">
                      {item.subject}
                    </td>
                    <td className="px-5 py-4 text-slate-600">{item.code}</td>
                    <td className="px-5 py-4 text-slate-600">{item.credits}</td>
                    <td className="px-5 py-4 font-bold text-blue-700">
                      {item.grade}
                    </td>
                    <td className="px-5 py-4 font-semibold text-green-700">
                      {item.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Sample demonstration results only. These are not actual student marks.
        </p>
      </section>
    </main>
  );
}
