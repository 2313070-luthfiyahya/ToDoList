"use client";

import Link from "next/link";
import {
  IconArrowRight,
  IconCalendar,
  IconChecklist,
  IconCircleCheck,
  IconPlus,
} from "@tabler/icons-react";
import { useEffect, useMemo, useState } from "react";

import { getTasks } from "@/lib/task-storage";
import type { Task } from "@/types/task";

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const summary = useMemo(() => {
    const completed = tasks.filter((task) => task.status === "completed").length;
    const active = tasks.filter((task) => task.status === "active").length;

    return {
      total: tasks.length,
      active,
      completed,
    };
  }, [tasks]);

  const recentTasks = tasks.slice(0, 4);

  return (
    <main className="p-5 md:p-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-blue-600">Overview</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Dashboard
          </h1>
          <p className="mt-2 text-slate-500">
            Ringkasan aktivitas task kamu hari ini.
          </p>
        </div>

        <Link
          href="/dashboard/tasks/add"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <IconPlus size={20} />
          Tambah Task
        </Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Task</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {summary.total}
              </p>
            </div>

            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <IconChecklist size={26} />
            </div>
          </div>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Task Aktif</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {summary.active}
              </p>
            </div>

            <div className="rounded-xl bg-amber-100 p-3 text-amber-600">
              <IconCalendar size={26} />
            </div>
          </div>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Task Selesai</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {summary.completed}
              </p>
            </div>

            <div className="rounded-xl bg-green-100 p-3 text-green-600">
              <IconCircleCheck size={26} />
            </div>
          </div>
        </article>
      </section>

      <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 md:p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Task Terbaru
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Beberapa task yang kamu miliki.
            </p>
          </div>

          <Link
            href="/dashboard/tasks"
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Lihat semua
            <IconArrowRight size={18} />
          </Link>
        </div>

        {recentTasks.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
            <p className="font-medium text-slate-700">
              Kamu belum memiliki task.
            </p>

            <Link
              href="/dashboard/tasks/add"
              className="mt-3 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Buat task pertama
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentTasks.map((task) => (
              <Link
                key={task.id}
                href={`/dashboard/tasks/${task.id}`}
                className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <div className="min-w-0">
                  <p
                    className={`truncate font-semibold ${
                      task.status === "completed"
                        ? "text-slate-400 line-through"
                        : "text-slate-800"
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {task.category}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    task.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {task.status === "completed" ? "Selesai" : "Aktif"}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}