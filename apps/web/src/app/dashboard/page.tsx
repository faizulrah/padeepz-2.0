
const quickLinks = [
  { icon: "📚", title: "Study Materials", subtitle: "Notes and learning PDFs", color: "bg-blue-100", href: "/study-materials" },
  { icon: "📝", title: "Question Papers", subtitle: "Previous year papers", color: "bg-purple-100", href: "/question-papers" },
  { icon: "📅", title: "Exam Timetable", subtitle: "Upcoming examinations", color: "bg-orange-100", href: "/exam-timetable" },
  { icon: "📊", title: "My Results", subtitle: "Academic performance", color: "bg-green-100", href: "/results" },
  { icon: "🧮", title: "GPA Calculator", subtitle: "Calculate GPA and CGPA", color: "bg-indigo-100", href: "/gpa-calculator" },
  { icon: "🔔", title: "Notifications", subtitle: "Latest announcements", color: "bg-pink-100", href: "/notifications" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 bg-blue-950 p-6 text-white md:block">
          <a href="/" className="text-2xl font-extrabold">PADEEPZ<span className="text-blue-300">.</span></a>
          <p className="mt-2 text-xs tracking-widest text-blue-300">STUDENT PORTAL</p>

          <nav className="mt-12 space-y-3 text-sm">
            <a href="/dashboard" className="block rounded-xl bg-blue-800 px-4 py-3 font-semibold">🏠 Dashboard</a>
            <a href="#resources" className="block rounded-xl px-4 py-3 text-blue-100 hover:bg-blue-900">📚 Study Materials</a>
            <a href="#resources" className="block rounded-xl px-4 py-3 text-blue-100 hover:bg-blue-900">📝 Question Papers</a>
            <a href="#resources" className="block rounded-xl px-4 py-3 text-blue-100 hover:bg-blue-900">📅 Exam Timetable</a>
            <a href="#resources" className="block rounded-xl px-4 py-3 text-blue-100 hover:bg-blue-900">📊 Results</a>
            <a href="#resources" className="block rounded-xl px-4 py-3 text-blue-100 hover:bg-blue-900">🧮 GPA Calculator</a>
            <a href="/profile" className="block rounded-xl px-4 py-3 text-blue-100 hover:bg-blue-900">
  👤 My Profile
</a>
          </nav>

          <a href="/" className="mt-16 block rounded-xl border border-blue-700 px-4 py-3 text-center text-sm text-blue-100 hover:bg-blue-900">
            ← Back to Website
          </a>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-5 sm:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Student Portal</p>
              <h1 className="mt-1 text-xl font-extrabold text-slate-900">Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
  <span className="hidden text-sm text-slate-500 sm:block">
    Welcome, Student
  </span>

  <a
    href="/profile"
    title="My Profile"
    className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-800 hover:bg-blue-200"
  >
    S
  </a>

  <a
    href="/login"
    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
  >
    Logout
  </a>
</div>
          </header>

          <div className="p-5 sm:p-8">
            <section className="rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-700 p-7 text-white sm:p-10">
              <p className="text-sm font-semibold text-blue-200">YOUR ACADEMIC SPACE</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Welcome to PADEEPZ 2.0! 🎓</h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-blue-100">
                Your learning resources, academic updates and student tools are all in one place.
              </p>
              <a href="#resources" className="mt-6 inline-block rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-900 hover:bg-blue-50">
                Explore Resources →
              </a>
            </section>

            <section className="mt-9">
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">Quick Access</h2>
                  <p className="mt-1 text-sm text-slate-500">Your essential academic tools</p>
                </div>
              </div>

              <div id="resources" className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {quickLinks.map((item) => (
                  <a key={item.title} href={item.href || "#"} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${item.color}`}>
                      {item.icon}
                    </div>
                    <h3 className="mt-4 font-bold text-slate-900 group-hover:text-blue-700">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{item.subtitle}</p>
                    <p className="mt-4 text-sm font-bold text-blue-700">Open →</p>
                  </a>
                ))}
              </div>
            </section>

            <section className="mt-9 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-extrabold text-slate-900">Latest Updates</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Academic announcements and notifications will appear here once the backend is connected.
              </p>
              <div className="mt-4 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
                🔔 Welcome to the PADEEPZ 2.0 student dashboard!
              </div>
            </section>

            <footer className="py-8 text-center text-xs text-slate-400">
              © 2026 PADEEPZ 2.0 · Student Portal
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
