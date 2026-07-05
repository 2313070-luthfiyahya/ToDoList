"use client";

import { IconDeviceFloppy, IconMail, IconUser } from "@tabler/icons-react";
import { useEffect, useState } from "react";

type Profile = {
  name: string;
  email: string;
};

const PROFILE_KEY = "todo-profile";

const defaultProfile: Profile = {
  name: "User",
  email: "user@email.com",
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const savedProfile = window.localStorage.getItem(PROFILE_KEY);

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile) as Profile);
    }
  }, []);

  const handleSave = () => {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    setIsSaved(true);

    window.setTimeout(() => {
      setIsSaved(false);
    }, 2500);
  };

  return (
    <main className="p-5 md:p-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">Account</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Profile</h1>
          <p className="mt-2 text-slate-500">
            Kelola informasi akun kamu.
          </p>
        </div>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <IconUser size={32} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {profile.name || "User"}
              </h2>
              <p className="text-sm text-slate-500">{profile.email}</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Nama
              </label>
              <input
                id="name"
                value={profile.name}
                onChange={(event) =>
                  setProfile({ ...profile, name: event.target.value })
                }
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email
              </label>

              <div className="relative">
                <IconMail
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(event) =>
                    setProfile({ ...profile, email: event.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 py-3 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <p className="text-sm font-medium text-green-600">
                {isSaved ? "Profile berhasil disimpan." : ""}
              </p>

              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                <IconDeviceFloppy size={20} />
                Simpan Profile
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}