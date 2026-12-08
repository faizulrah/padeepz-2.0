
"use client";

import { useState } from "react";

const papers = [
  { subject: "Engineering Mathematics", code: "MA3151", year: "2025", semester: "Semester 1", department: "CSE" },
  { subject: "Programming in C", code: "CS3251", year: "2024", semester: "Semester 2", department: "CSE" },
  { subject: "Database Management Systems", code: "CS3491", year: "2025", semester: "Semester 4", department: "CSE" },
  { subject: "Operating Systems", code: "CS3501", year: "2023", semester: "Semester 5", department: "CSE" },
  { subject: "Engineering Physics", code: "PH3151", year: "2024", semester: "Semester 1", department: "ECE" },
  { subject: "Digital Electronics", code: "EC3452", year: "2025", semester: "Semester 4", department: "ECE" },
];

export default function QuestionPapersPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [year, setYear] = useState("All");

  const filteredPapers = papers.filter((paper) => {
    const matchesSearch =
      paper.subject.toLowerCase().includes(search.toLowerCase()) ||
      paper.code.toLowerCase().includes(search.toLowerCase());

    return (
      matchesSearch &&
      (department === "All" || paper.department === department) &&
      (year === "All" || paper.year === year)
    );
  });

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

      <section className="bg-gradient-to-r from-purple-950 to-blue-700 px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-widest text-purple-200">
            EXAM PREPARATION
          </p>
          <h1 className="mt-3 text-4xl font-extrabold">Question Papers</h1>
          <p className="mt-4 text-purple-100">
            Explore previous year question papers by subject and year.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Find Question Papers
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subject or code..."
              className="rounded-xl border px-4 py-3 text-sm"
            />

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
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="rounded-xl border px-4 py-3 text-sm"
            >
              <option value="All">All Years</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>
          </div>
        </div>

        <div className="mt-8 flex justify-between">
          <h2 className="text-xl font-extrabold text-slate-900">
            Available Papers
          </h2>
          <span className="text-sm text-slate-500">
            {filteredPapers.length} results
          </span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPapers.map((paper) => (
            <article
              key={paper.code}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <div className="flex justify-between">
                <span className="rounded-lg bg-purple-50 px-3 py-1 text-xs font-bold text-purple-700">
                  {paper.department}
                </span>
                <span className="text-2xl">📝</span>
              </div>

              <h3 className="mt-5 font-bold text-slate-900">
                {paper.subject}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Subject Code: {paper.code}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {paper.semester}
              </p>

              <div className="mt-5 flex justify-between border-t pt-4">
                <span className="text-xs font-semibold text-slate-600">
                  Year: {paper.year}
                </span>
                <span className="text-xs font-semibold text-purple-600">
                  Coming soon
                </span>
              </div>
            </article>
          ))}
        </div>

        {filteredPapers.length === 0 && (
          <div className="mt-6 rounded-2xl bg-white p-10 text-center">
            <h3 className="font-bold text-slate-900">
              No papers found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another subject or filter.
            </p>
          </div>
        )}

        <p className="mt-8 text-center text-xs text-slate-400">
          Sample demonstration data only. Actual question papers will be added later.
        </p>
      </section>
    </main>
  );
}
