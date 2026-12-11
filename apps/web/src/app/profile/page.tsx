
"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const [profile, setProfile] = useState({
    name: "Student Name",
    registerNumber: "123456789",
    college: "Your College Name",
    department: "Computer Science and Engineering",
    semester: "Semester 1",
    email: "student@example.com",
    phone: "",
  });

  // Load saved profile when the page opens
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("padeepz-profile");

      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      }
    } catch {
      console.error("Unable to load saved profile.");
    }

    setIsLoaded(true);
  }, []);

  function updateProfile(field: keyof typeof profile, value: string) {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSave() {
    try {
      localStorage.setItem("padeepz-profile", JSON.stringify(profile));
      setIsEditing(false);
      alert("Profile saved successfully!");
    } catch {
      alert("Unable to save profile. Please try again.");
    }
  }

  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-blue-700">Loading profile...</p>
      </main>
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

      <section className="bg-gradient-to-r from-blue-950 to-blue-700 px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-widest text-blue-200">
            STUDENT ACCOUNT
          </p>
          <h1 className="mt-3 text-4xl font-extrabold">My Profile</h1>
          <p className="mt-4 text-blue-100">
            View and manage your student information.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-10">
        <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
          <div className="flex flex-col items-center gap-4 border-b p-8 sm:flex-row">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-3xl font-extrabold text-blue-800">
              {profile.name.charAt(0).toUpperCase()}
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-extrabold text-slate-900">
                {profile.name}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Register Number: {profile.registerNumber}
              </p>
              <span className="mt-2 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                Student Account
              </span>
            </div>

            <div className="sm:ml-auto">
              {!isEditing && (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
                >
                  Edit Profile
                </button>
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <h3 className="text-lg font-extrabold text-slate-900">
              Personal & Academic Information
            </h3>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-semibold text-slate-600">
                  Student Name
                </label>
                <input
                  value={profile.name}
                  disabled={!isEditing}
                  onChange={(e) => updateProfile("name", e.target.value)}
                  className="mt-2 w-full rounded-xl border px-4 py-3 text-sm disabled:bg-slate-50"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-600">
                  Register Number
                </label>
                <input
                  value={profile.registerNumber}
                  disabled={!isEditing}
                  onChange={(e) =>
                    updateProfile("registerNumber", e.target.value)
                  }
                  className="mt-2 w-full rounded-xl border px-4 py-3 text-sm disabled:bg-slate-50"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-600">
                  College Name
                </label>
                <input
                  value={profile.college}
                  disabled={!isEditing}
                  onChange={(e) => updateProfile("college", e.target.value)}
                  className="mt-2 w-full rounded-xl border px-4 py-3 text-sm disabled:bg-slate-50"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-600">
                  Department
                </label>
                <input
                  value={profile.department}
                  disabled={!isEditing}
                  onChange={(e) =>
                    updateProfile("department", e.target.value)
                  }
                  className="mt-2 w-full rounded-xl border px-4 py-3 text-sm disabled:bg-slate-50"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-600">
                  Semester
                </label>
                <select
                  value={profile.semester}
                  disabled={!isEditing}
                  onChange={(e) => updateProfile("semester", e.target.value)}
                  className="mt-2 w-full rounded-xl border px-4 py-3 text-sm disabled:bg-slate-50"
                >
                  {Array.from({ length: 8 }, (_, i) => (
                    <option key={i + 1} value={`Semester ${i + 1}`}>
                      Semester {i + 1}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-600">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profile.email}
                  disabled={!isEditing}
                  onChange={(e) => updateProfile("email", e.target.value)}
                  className="mt-2 w-full rounded-xl border px-4 py-3 text-sm disabled:bg-slate-50"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-sm font-semibold text-slate-600">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={profile.phone}
                  disabled={!isEditing}
                  onChange={(e) => updateProfile("phone", e.target.value)}
                  placeholder="Enter phone number"
                  className="mt-2 w-full rounded-xl border px-4 py-3 text-sm disabled:bg-slate-50"
                />
              </div>
            </div>

            {isEditing && (
              <div className="mt-8 flex flex-wrap gap-3 border-t pt-6">
                <button
                  type="button"
                  onClick={handleSave}
                  className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
                >
                  Save Changes
                </button>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="rounded-xl border px-6 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Profile information is saved in this browser. Database connection
          will be added later.
        </p>
      </section>
    </main>
  );
}
