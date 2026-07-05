import Link from "next/link";
import {
  IconArrowRight,
  IconCalendarCheck,
  IconChecklist,
  IconChartBar,
} from "@tabler/icons-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">
            TD
          </div>

          <div>
            <p className="font-bold text-slate-900">Todo App</p>
            <p className="text-xs text-slate-500">Task Manager</p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
          >
            Register
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:px-8 md:py-24">
        <div>
          <p className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Kelola tugas dengan lebih rapi
          </p>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            Selesaikan tugasmu, satu per satu.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Todo App membantu kamu mencatat task, mengatur deadline, melihat
            kalender, serta memantau progres pekerjaan.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Mulai Sekarang
              <IconArrowRight size={20} />
            </Link>

            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Lihat Dashboard
            </Link>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
          <div className="rounded-2xl bg-slate-50 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Progress Hari Ini</p>
                <p className="mt-1 text-3xl font-bold text-slate-900">75%</p>
              </div>

              <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                <IconChartBar size={26} />
              </div>
            </div>

            <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full w-3/4 rounded-full bg-blue-600" />
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
              <div className="rounded-lg bg-green-100 p-2 text-green-600">
                <IconChecklist size={20} />
              </div>

              <div>
                <p className="font-semibold text-slate-800">
                  Mengerjakan tugas pemrograman
                </p>
                <p className="text-sm text-slate-500">Kuliah</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">
              <div className="rounded-lg bg-amber-100 p-2 text-amber-600">
                <IconCalendarCheck size={20} />
              </div>

              <div>
                <p className="font-semibold text-slate-800">
                  Deadline laporan project
                </p>
                <p className="text-sm text-slate-500">Besok</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}