"use client";

import Link from "next/link";
import {
  IconCheck,
  IconCircle,
  IconEdit,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import { useEffect, useMemo, useState } from "react";

import { getTasks, saveTasks } from "@/lib/task-storage";
import type { Task, TaskStatus } from "@/types/task";

type Filter = "all" | TaskStatus;

function formatDate(date: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTasks(getTasks());
    setIsLoading(false);
  }, []);

  const filteredTasks = useMemo(() => {
    if (filter === "all") return tasks;

    return tasks.filter((task) => task.status === filter);
  }, [filter, tasks]);

  const toggleTaskStatus = (id: string) => {
    const updatedTasks: Task[] = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            status:
              task.status === "active"
                ? ("completed" as TaskStatus)
                : ("active" as TaskStatus),
          }
        : task,
    );
  
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };    

  const deleteTask = (id: string) => {
    const isConfirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus task ini?",
    );

    if (!isConfirmed) return;

    const updatedTasks = tasks.filter((task) => task.id !== id);

    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-8 md:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">Dashboard</p>
            <h1 className="text-3xl font-bold text-slate-900">My Tasks</h1>
            <p className="mt-1 text-slate-500">
              Kelola semua tugasmu di satu tempat.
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

        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              filter === "all"
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
            }`}
          >
            Semua
          </button>

          <button
            onClick={() => setFilter("active")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              filter === "active"
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
            }`}
          >
            Aktif
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              filter === "completed"
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
            }`}
          >
            Selesai
          </button>
        </div>

        <section className="space-y-3">
          {isLoading ? (
            <div className="rounded-xl bg-white p-8 text-center text-slate-500 shadow-sm ring-1 ring-slate-200">
              Memuat tasks...
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="font-semibold text-slate-700">
                Belum ada task pada kategori ini.
              </p>
              <Link
                href="/dashboard/tasks/add"
                className="mt-3 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Tambah task pertama
              </Link>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <article
                key={task.id}
                className="flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => toggleTaskStatus(task.id)}
                    aria-label="Ubah status task"
                    className="mt-0.5 text-blue-600"
                  >
                    {task.status === "completed" ? (
                      <IconCheck size={24} />
                    ) : (
                      <IconCircle size={24} />
                    )}
                  </button>

                  <div>
                    <Link
                      href={`/dashboard/tasks/${task.id}`}
                      className={`text-lg font-semibold ${
                        task.status === "completed"
                          ? "text-slate-400 line-through"
                          : "text-slate-800"
                      }`}
                    >
                      {task.title}
                    </Link>

                    <div className="mt-2 flex flex-wrap gap-2 text-sm">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                        {task.category}
                      </span>

                      <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">
                        Deadline: {formatDate(task.dueDate)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 self-end sm:self-auto">
                  <Link
                    href={`/dashboard/tasks/${task.id}/edit`}
                    className="rounded-lg p-2 text-amber-600 transition hover:bg-amber-50"
                    aria-label="Edit task"
                  >
                    <IconEdit size={20} />
                  </Link>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                    aria-label="Hapus task"
                  >
                    <IconTrash size={20} />
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </main>
  );
}