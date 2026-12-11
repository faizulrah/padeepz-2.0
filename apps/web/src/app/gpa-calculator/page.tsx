
"use client";

import { useState } from "react";

const gradePoints: Record<string, number> = {
  O: 10,
  "A+": 9,
  A: 8,
  "B+": 7,
  B: 6,
  C: 5,
  RA: 0,
};

type Subject = {
  id: number;
  name: string;
  credits: number;
  grade: string;
};

export default function GPACalculatorPage() {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: 1, name: "Subject 1", credits: 4, grade: "A" },
    { id: 2, name: "Subject 2", credits: 3, grade: "A+" },
  ]);

  const totalCredits = subjects.reduce(
    (sum, subject) => sum + (Number(subject.credits) || 0),
    0
  );

  const totalPoints = subjects.reduce(
    (sum, subject) =>
      sum +
      (Number(subject.credits) || 0) * (gradePoints[subject.grade] ?? 0),
    0
  );

  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

  function updateSubject(
    id: number,
    field: keyof Subject,
    value: string | number
  ) {
    setSubjects((current) =>
      current.map((subject) =>
        subject.id === id ? { ...subject, [field]: value } : subject
      )
    );
  }

  function addSubject() {
    setSubjects((current) => [
      ...current,
      {
        id: Date.now(),
        name: `Subject ${current.length + 1}`,
        credits: 3,
        grade: "A",
      },
    ]);
  }

  function removeSubject(id: number) {
    setSubjects((current) =>
      current.filter((subject) => subject.id !== id)
    );
  }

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

      <section className="bg-gradient-to-r from-indigo-950 to-blue-700 px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-widest text-indigo-200">
            STUDENT TOOLS
          </p>
          <h1 className="mt-3 text-4xl font-extrabold">GPA Calculator</h1>
          <p className="mt-4 text-indigo-100">
            Calculate your semester GPA using subject credits and grades.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border bg-white p-6 shadow-sm md:col-span-2">
            <h2 className="text-xl font-extrabold text-slate-900">
              Enter Your Subjects
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Add each subject, its credit value and earned grade.
            </p>

            <div className="mt-6 space-y-4">
              {subjects.map((subject) => (
                <div
                  key={subject.id}
                  className="grid gap-3 rounded-xl border p-4 sm:grid-cols-12 sm:items-end"
                >
                  <div className="sm:col-span-5">
                    <label className="text-xs font-semibold text-slate-600">
                      Subject Name
                    </label>
                    <input
                      value={subject.name}
                      onChange={(e) =>
                        updateSubject(subject.id, "name", e.target.value)
                      }
                      className="mt-2 w-full rounded-lg border px-3 py-2 text-sm"
                      placeholder="Subject name"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-slate-600">
                      Credits
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      value={subject.credits}
                      onChange={(e) =>
                        updateSubject(
                          subject.id,
                          "credits",
                          Math.max(0, Number(e.target.value))
                        )
                      }
                      className="mt-2 w-full rounded-lg border px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="text-xs font-semibold text-slate-600">
                      Grade
                    </label>
                    <select
                      value={subject.grade}
                      onChange={(e) =>
                        updateSubject(subject.id, "grade", e.target.value)
                      }
                      className="mt-2 w-full rounded-lg border px-3 py-2 text-sm"
                    >
                      {Object.keys(gradePoints).map((grade) => (
                        <option key={grade} value={grade}>
                          {grade} ({gradePoints[grade]})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="button"
                      onClick={() => removeSubject(subject.id)}
                      className="w-full rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addSubject}
              className="mt-5 rounded-xl bg-blue-50 px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-100"
            >
              + Add Subject
            </button>
          </article>

          <aside className="rounded-2xl bg-blue-950 p-6 text-white shadow-sm">
            <p className="text-sm font-semibold text-blue-200">
              YOUR SEMESTER GPA
            </p>
            <h2 className="mt-4 text-5xl font-extrabold">
              {gpa.toFixed(2)}
            </h2>
            <p className="mt-2 text-sm text-blue-200">
              Out of 10.00
            </p>

            <div className="mt-8 space-y-4 border-t border-blue-800 pt-5">
              <div className="flex justify-between text-sm">
                <span className="text-blue-200">Total Credits</span>
                <strong>{totalCredits}</strong>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-blue-200">Total Grade Points</span>
                <strong>{totalPoints.toFixed(2)}</strong>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-blue-200">Subjects</span>
                <strong>{subjects.length}</strong>
              </div>
            </div>

            <p className="mt-8 rounded-xl bg-blue-900 p-4 text-xs leading-5 text-blue-100">
              GPA = Sum of (Credits × Grade Points) ÷ Total Credits.
              Check your institution&apos;s official grading rules before
              using this result.
            </p>
          </aside>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          Grade-point values shown are sample values. Your college or
          university may use a different grading scale.
        </p>
      </section>
    </main>
  );
}
