
const features = [
  {
    icon: "📚",
    title: "Study Materials",
    description: "Access notes, PDFs and subject-wise learning resources.",
    href: "#study-materials",
    color: "bg-blue-50",
  },
  {
    icon: "📝",
    title: "Question Papers",
    description: "Prepare with previous year university question papers.",
    href: "#question-papers",
    color: "bg-purple-50",
  },
  {
    icon: "📅",
    title: "Exam Timetable",
    description: "Keep track of upcoming exams and schedules.",
    href: "#timetable",
    color: "bg-orange-50",
  },
  {
    icon: "📊",
    title: "Results",
    description: "Find your academic results and performance details.",
    href: "#results",
    color: "bg-green-50",
  },
  {
    icon: "🧮",
    title: "GPA Calculator",
    description: "Calculate your GPA and CGPA with ease.",
    href: "#calculator",
    color: "bg-pink-50",
  },
  {
    icon: "🔔",
    title: "Notifications",
    description: "Stay updated with important academic announcements.",
    href: "#updates",
    color: "bg-yellow-50",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-xl font-bold text-white">
              P
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-blue-900">
                PADEEPZ<span className="text-blue-600">.</span>
              </h1>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-slate-500">
                LEARN · GROW · SUCCEED
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="text-blue-700">Home</a>
            <a href="#resources" className="transition hover:text-blue-700">Resources</a>
            <a href="#updates" className="transition hover:text-blue-700">Updates</a>
            <a href="#about" className="transition hover:text-blue-700">About</a>
          </nav>

          <a
            href="#resources"
            className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
          >
            Explore Portal →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-800">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-indigo-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">
          <div>
            <span className="inline-flex rounded-full border border-blue-300/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-blue-100">
              YOUR COMPLETE STUDENT COMPANION
            </span>

            <h2 className="mt-7 max-w-2xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Your Learning.
              <br />
              Your Future.
              <br />
              <span className="text-blue-300">One Platform.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
              Everything you need for your academic journey. Discover study
              materials, question papers, exam updates and powerful student tools
              in one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#resources"
                className="rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-blue-900 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore Resources →
              </a>
              <a
                href="#about"
                className="rounded-xl border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Discover PADEEPZ
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-sm text-blue-100">
              <div>
                <p className="text-2xl font-extrabold text-white">One</p>
                <p>Student Platform</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">Easy</p>
                <p>Learning Access</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">Anytime</p>
                <p>Study Resources</p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-100">Welcome to</p>
                  <h3 className="mt-1 text-2xl font-bold text-white">PADEEPZ 2.0</h3>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl">
                  🎓
                </div>
              </div>

              <div className="mt-7 rounded-2xl bg-white p-5">
                <p className="text-sm font-semibold text-slate-500">YOUR ACADEMIC HUB</p>
                <h4 className="mt-2 text-xl font-bold text-slate-900">
                  Everything in one place.
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Your essential academic resources, organized and ready when
                  you need them.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-blue-50 p-4">
                    <span className="text-2xl">📚</span>
                    <p className="mt-2 text-sm font-bold text-blue-900">Learn</p>
                  </div>
                  <div className="rounded-xl bg-purple-50 p-4">
                    <span className="text-2xl">🎯</span>
                    <p className="mt-2 text-sm font-bold text-purple-900">Achieve</p>
                  </div>
                  <div className="rounded-xl bg-green-50 p-4">
                    <span className="text-2xl">📈</span>
                    <p className="mt-2 text-sm font-bold text-green-900">Improve</p>
                  </div>
                  <div className="rounded-xl bg-orange-50 p-4">
                    <span className="text-2xl">🚀</span>
                    <p className="mt-2 text-sm font-bold text-orange-900">Succeed</p>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-center text-xs text-blue-100">
                LEARN SMARTER. MOVE FORWARD.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="resources" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-[0.2em] text-blue-700">
            EVERYTHING YOU NEED
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Explore Student Resources
          </h2>
          <p className="mt-4 leading-7 text-slate-500">
            Your academic essentials, brought together in one simple platform.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <a
              key={feature.title}
              href={feature.href}
              className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="mt-6 text-lg font-bold text-slate-900 transition group-hover:text-blue-700">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                {feature.description}
              </p>
              <p className="mt-5 text-sm font-bold text-blue-700">
                Explore <span aria-hidden="true">→</span>
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Updates */}
      <section id="updates" className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center lg:px-8">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-blue-700">
              STAY INFORMED
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Never Miss an Important Update
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Stay connected with academic announcements, examination
              information and important student updates.
            </p>
          </div>

          <div className="rounded-2xl bg-blue-50 p-7 sm:p-9">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-2xl text-white">
                🔔
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Updates coming soon</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  The announcements and notification system will be connected
                  as we build the PADEEPZ 2.0 backend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-5 py-16 text-center lg:px-8">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Built for Your Academic Journey
        </h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
          PADEEPZ 2.0 aims to bring learning resources and essential academic
          tools together in a student-friendly digital experience.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-5 py-8 text-center text-sm text-slate-400">
        <p className="font-bold tracking-wide text-white">PADEEPZ 2.0</p>
        <p className="mt-2">Learn · Grow · Succeed</p>
        <p className="mt-4">© 2026 PADEEPZ. All rights reserved.</p>
      </footer>
    </main>
  );
}
