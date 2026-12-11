
"use client";

import { useState } from "react";

const notifications = [
  {
    id: 1,
    title: "Welcome to PADEEPZ 2.0!",
    message: "Your student portal is ready. Explore study materials, question papers and academic tools.",
    category: "General",
    date: "2026-12-08",
    unread: true,
  },
  {
    id: 2,
    title: "Exam Timetable Update",
    message: "Check the examination timetable section for the latest schedule information.",
    category: "Exam",
    date: "2026-12-07",
    unread: true,
  },
  {
    id: 3,
    title: "Study Materials",
    message: "Subject-wise study materials will be available in the student portal.",
    category: "Academic",
    date: "2026-12-06",
    unread: false,
  },
  {
    id: 4,
    title: "Question Papers",
    message: "Previous year question paper resources are being organised for students.",
    category: "Academic",
    date: "2026-12-05",
    unread: false,
  },
];

export default function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [items, setItems] = useState(notifications);

  const filteredItems = items.filter(
    (item) => filter === "All" || item.category === filter
  );

  const unreadCount = items.filter((item) => item.unread).length;

  function markAllRead() {
    setItems((current) =>
      current.map((item) => ({ ...item, unread: false }))
    );
  }

  function toggleRead(id: number) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, unread: !item.unread } : item
      )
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

      <section className="bg-gradient-to-r from-slate-950 to-blue-800 px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-widest text-blue-200">
            STUDENT UPDATES
          </p>
          <h1 className="mt-3 text-4xl font-extrabold">Notifications 🔔</h1>
          <p className="mt-4 text-blue-100">
            Stay updated with academic announcements and important information.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-10">
        <div className="flex flex-col gap-4 rounded-2xl border bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-500">Unread Notifications</p>
            <h2 className="mt-1 text-3xl font-extrabold text-slate-900">
              {unreadCount}
            </h2>
          </div>

          <button
            type="button"
            onClick={markAllRead}
            className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            Mark All as Read
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {["All", "General", "Exam", "Academic"].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`rounded-full px-5 py-2 text-sm font-semibold ${
                filter === category
                  ? "bg-blue-700 text-white"
                  : "border bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className={`rounded-2xl border bg-white p-5 shadow-sm ${
                item.unread ? "border-l-4 border-l-blue-600" : ""
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-3">
                  <span className="text-2xl">
                    {item.category === "Exam"
                      ? "📅"
                      : item.category === "Academic"
                        ? "📚"
                        : "🔔"}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-slate-900">
                        {item.title}
                      </h3>
                      {item.unread && (
                        <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-bold text-blue-700">
                          New
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.message}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                      <span>{item.category}</span>
                      <span>
                        {new Date(`${item.date}T00:00:00`).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleRead(item.id)}
                  className="shrink-0 text-left text-xs font-bold text-blue-700 hover:underline"
                >
                  {item.unread ? "Mark as Read" : "Mark as Unread"}
                </button>
              </div>
            </article>
          ))}

          {filteredItems.length === 0 && (
            <div className="rounded-2xl border bg-white p-10 text-center">
              <h3 className="font-bold text-slate-900">
                No notifications found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                There are no notifications in this category.
              </p>
            </div>
          )}
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          Sample notifications only. Live announcements will appear after backend integration.
        </p>
      </section>
    </main>
  );
}
