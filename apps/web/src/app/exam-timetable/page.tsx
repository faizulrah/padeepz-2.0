
"use client";

import { useState } from "react";

const exams = [
  { subject: "Engineering Mathematics", code: "MA3151", date: "2026-12-15", time: "10:00 AM - 01:00 PM", semester: "Semester 1", department: "CSE" },
  { subject: "Programming in C", code: "CS3251", date: "2026-12-17", time: "10:00 AM - 01:00 PM", semester: "Semester 2", department: "CSE" },
  { subject: "Database Management Systems", code: "CS3491", date: "2026-12-19", time: "02:00 PM - 05:00 PM", semester: "Semester 4", department: "CSE" },
  { subject: "Operating Systems", code: "CS3501", date: "2026-12-22", time: "10:00 AM - 01:00 PM", semester: "Semester 5", department: "CSE" },
  { subject: "Engineering Physics", code: "PH3151", date: "2026-12-16", time: "02:00 PM - 05:00 PM", semester: "Semester 1", department: "ECE" },
  { subject: "Digital Electronics", code: "EC3452", date: "2026-12-20", time: "10:00 AM - 01:00 PM", semester: "Semester 4", department: "ECE" },
];

export default function ExamTimetablePage() {
  const [department, setDepartment] = useState("All");
  const [semester, setSemester] = useState("All");

  const filteredExams = exams
    .filter((exam) =>
      (department === "All" || exam.department === department) &&
      (semester === "All" || exam.semester === semester)
    )
    .sort((a, b) => a.date.localeCompare(b.date));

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

      <section className="bg-gradient-to-r from-orange-950 to-orange-600 px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-widest text-orange-200">
            EXAM SCHEDULE
          </p>
          <h1 className="mt-3 text-4xl font-extrabold">Exam Timetable</h1>
          <p className="mt-4 text-orange-100">
            View your upcoming examination dates and timings.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Filter Examinations
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="rounded-xl border px-4 py-3 text-sm"
            >
              <option value="All">All Departments</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
            </select>

            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="rounded-xl border px-4 py-3 text-sm"
            >
              <option value="All">All Semesters</option>
              {Array.from({ length: 8 }, (_, i) => (
                <option key={i + 1} value={`Semester ${i + 1}`}>
                  Semester {i + 1}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900">
            Upcoming Examinations
          </h2>
          <span className="text-sm text-slate-500">
            {filteredExams.length} exams
          </span>
        </div>

        <div className="mt-5 space-y-4">
          {filteredExams.map((exam) => (
            <article
              key={exam.code}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="rounded-lg bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
                    {exam.department} · {exam.semester}
                  </span>
                  <h3 className="mt-3 font-bold text-slate-900">
                    {exam.subject}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Subject Code: {exam.code}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 px-5 py-4 sm:min-w-52">
                  <p className="font-bold text-slate-900">
                    {new Date(`${exam.date}T00:00:00`).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {exam.time}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredExams.length === 0 && (
          <div className="mt-6 rounded-2xl bg-white p-10 text-center">
            <h3 className="font-bold text-slate-900">
              No examinations found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another department or semester.
            </p>
          </div>
        )}

        <p className="mt-8 text-center text-xs text-slate-400">
          Sample demonstration timetable only. These are not official examination dates.
        </p>
      </section>
    </main>
  );
}
