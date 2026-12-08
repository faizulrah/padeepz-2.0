"use client";

import { useState } from "react";

const materials = [
  { subject: "Engineering Mathematics", code: "MA3151", semester: "Semester 1", department: "CSE", type: "Notes" },
  { subject: "Programming in C", code: "CS3251", semester: "Semester 2", department: "CSE", type: "Question Bank" },
  { subject: "Database Management Systems", code: "CS3491", semester: "Semester 4", department: "CSE", type: "Notes" },
  { subject: "Operating Systems", code: "CS3501", semester: "Semester 5", department: "CSE", type: "Notes" },
  { subject: "Engineering Physics", code: "PH3151", semester: "Semester 1", department: "ECE", type: "Question Bank" },
  { subject: "Digital Electronics", code: "EC3452", semester: "Semester 4", department: "ECE", type: "Notes" },
];

export default function StudyMaterialsPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [semester, setSemester] = useState("All");

  const filteredMaterials = materials.filter((item) => {
    const searchMatch =
      item.subject.toLowerCase().includes(search.toLowerCase()) ||
      item.code.toLowerCase().includes(search.toLowerCase());

    return (
      searchMatch &&
      (department === "All" || item.department === department) &&
      (semester === "All" || item.semester === semester)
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

      <section className="bg-gradient-to-r from-blue-950 to-blue-700 px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-widest text-blue-200">
            STUDENT RESOURCES
          </p>
          <h1 className="mt-3 text-4xl font-extrabold">Study Materials</h1>
          <p className="mt-4 text-blue-100">
            Find subject-wise notes and question banks for your preparation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Find Your Materials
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

        <div className="mt-8 flex justify-between">
          <h2 className="text-xl font-extrabold text-slate-900">
            Available Materials
          </h2>
          <span className="text-sm text-slate-500">
            {filteredMaterials.length} results
          </span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredMaterials.map((item) => (
            <article
              key={item.code}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <div className="flex justify-between">
                <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                  {item.department}
                </span>
                <span className="text-2xl">📘</span>
              </div>

              <h3 className="mt-5 font-bold text-slate-900">
                {item.subject}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Subject Code: {item.code}
              </p>
              <p className="mt-1 text-sm text-slate-500">{item.semester}</p>

              <div className="mt-5 flex justify-between border-t pt-4">
                <span className="text-xs font-semibold text-slate-600">
                  {item.type}
                </span>
                <span className="text-xs font-semibold text-blue-600">
                  Coming soon
                </span>
              </div>
            </article>
          ))}
        </div>

        {filteredMaterials.length === 0 && (
          <div className="mt-6 rounded-2xl bg-white p-10 text-center">
            <h3 className="font-bold text-slate-900">
              No materials found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another subject or filter.
            </p>
          </div>
        )}

        <p className="mt-8 text-center text-xs text-slate-400">
          Sample demonstration data only.
        </p>
      </section>
    </main>
  );
}