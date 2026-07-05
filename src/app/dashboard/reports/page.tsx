"use client";

import {
  IconChartBar,
  IconChecklist,
  IconCircleCheck,
  IconClock,
} from "@tabler/icons-react";
import { useEffect, useMemo, useState } from "react";

import { getTasks } from "@/lib/task-storage";
import type { Task } from "@/types/task";

export default function ReportsPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTasks(getTasks());
    setIsLoading(false);
  }, []);

  const report = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(
      (task) => task.status === "completed",
    ).length;
    const active = tasks.filter((task) => task.status === "active").length;

    const completionRate =
      total === 0 ? 0 : Math.round((completed / total) * 100);

    return {
      total,
      completed,
      active,
      completionRate,
    };
  }, [tasks]);

  const categoryStats = useMemo(() => {
    const categoryMap = new Map<
      string,
      { total: number; completed: number }
    >();

    tasks.forEach((task) => {
      const currentCategory = categoryMap.get(task.category) ?? {
        total: 0,
        completed: 0,
      };

      categoryMap.set(task.category, {
        total: currentCategory.total + 1,
        completed:
          currentCategory.completed +
          (task.status === "completed" ? 1 : 0),
      });
    });

    return Array.from(categoryMap.entries())
      .map(([name, stats]) => ({
        name,
        total: stats.total,
        completed: stats.completed,
        percentage:
          stats.total === 0
            ? 0
            : Math.round((stats.completed / stats.total) * 100),
      }))
      .sort((first, second) => second.total - first.total);
  }, [tasks]);

  if (isLoading) {
    return (
      <main className="p-5 md:p-8">
        <div className="rounded-xl bg-white p-8 text-center text-slate-500 shadow-sm ring-1 ring-slate-200">
          Memuat laporan...
        </div>
      </main>
    );
  }

  return (
    <main className="p-5 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">Analytics</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Reports</h1>
          <p className="mt-2 text-slate-500">
            Ringkasan progres seluruh task kamu.
          </p>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Total Task</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {report.total}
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
                  {report.active}
                </p>
              </div>

              <div className="rounded-xl bg-amber-100 p-3 text-amber-600">
                <IconClock size={26} />
              </div>
            </div>
          </article>

          <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Task Selesai</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {report.completed}
                </p>
              </div>

              <div className="rounded-xl bg-green-100 p-3 text-green-600">
                <IconCircleCheck size={26} />
              </div>
            </div>
          </article>

          <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Penyelesaian</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {report.completionRate}%
                </p>
              </div>

              <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                <IconChartBar size={26} />
              </div>
            </div>
          </article>
        </section>

        <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 md:p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Progress Keseluruhan
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Persentase task yang sudah diselesaikan.
            </p>
          </div>

          <div className="h-4 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${report.completionRate}%` }}
            />
          </div>

          <div className="mt-3 flex justify-between text-sm">
            <span className="text-slate-500">
              {report.completed} dari {report.total} task selesai
            </span>
            <span className="font-semibold text-blue-600">
              {report.completionRate}%
            </span>
          </div>
        </section>

        <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 md:p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Progress per Kategori
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Jumlah task dan progres pada setiap kategori.
            </p>
          </div>

          {categoryStats.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
              Belum ada data task untuk ditampilkan.
            </div>
          ) : (
            <div className="space-y-5">
              {categoryStats.map((category) => (
                <article key={category.name}>
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-800">
                        {category.name}
                      </p>
                      <p className="text-sm text-slate-500">
                        {category.completed} dari {category.total} task selesai
                      </p>
                    </div>

                    <span className="text-sm font-bold text-blue-600">
                      {category.percentage}%
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all"
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}