"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  IconArrowLeft,
  IconCalendar,
  IconCheck,
  IconCircle,
  IconEdit,
  IconTrash,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";

import { getTasks, saveTasks } from "@/lib/task-storage";
import type { Task, TaskStatus } from "@/types/task";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export default function TaskDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [task, setTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentTasks = getTasks();
    const selectedTask = currentTasks.find((item) => item.id === params.id);

    setTask(selectedTask ?? null);
    setIsLoading(false);
  }, [params.id]);

  const toggleTaskStatus = () => {
    if (!task) return;

    const updatedTask: Task = {
      ...task,
      status:
        task.status === "active"
          ? ("completed" as TaskStatus)
          : ("active" as TaskStatus),
    };

    const updatedTasks = getTasks().map((item) =>
      item.id === task.id ? updatedTask : item,
    );

    saveTasks(updatedTasks);
    setTask(updatedTask);
  };

  const deleteTask = () => {
    if (!task) return;

    const isConfirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus task ini?",
    );

    if (!isConfirmed) return;

    const updatedTasks = getTasks().filter((item) => item.id !== task.id);

    saveTasks(updatedTasks);
    router.push("/dashboard/tasks");
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-slate-50 px-5 py-8 md:px-10">
        <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 text-center text-slate-500 shadow-sm ring-1 ring-slate-200">
          Memuat detail task...
        </div>
      </main>
    );
  }

  if (!task) {
    return (
      <main className="min-h-screen bg-slate-50 px-5 py-8 md:px-10">
        <div className="mx-auto max-w-3xl rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
          <h1 className="text-2xl font-bold text-slate-900">
            Task tidak ditemukan
          </h1>
          <p className="mt-2 text-slate-500">
            Task mungkin sudah dihapus atau URL tidak valid.
          </p>

          <Link
            href="/dashboard/tasks"
            className="mt-6 inline-flex rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Kembali ke My Tasks
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-8 md:px-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/dashboard/tasks"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
        >
          <IconArrowLeft size={18} />
          Kembali ke Tasks
        </Link>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">Detail Task</p>

              <h1
                className={`mt-2 text-3xl font-bold ${
                  task.status === "completed"
                    ? "text-slate-400 line-through"
                    : "text-slate-900"
                }`}
              >
                {task.title}
              </h1>

              <span
                className={`mt-4 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                  task.status === "completed"
                    ? "bg-green-100 text-green-700"
                    : "bg-amber-100 text-amber-700"
                }`}
              >
                {task.status === "completed" ? "Selesai" : "Aktif"}
              </span>
            </div>

            <button
              onClick={toggleTaskStatus}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-700"
            >
              {task.status === "completed" ? (
                <>
                  <IconCircle size={20} />
                  Jadikan Aktif
                </>
              ) : (
                <>
                  <IconCheck size={20} />
                  Tandai Selesai
                </>
              )}
            </button>
          </div>

          <div className="space-y-4 border-t border-slate-200 pt-6">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Kategori</p>
              <p className="mt-1 text-lg font-semibold text-slate-800">
                {task.category}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <IconCalendar size={18} />
                Deadline
              </div>
              <p className="mt-1 text-lg font-semibold text-slate-800">
                {formatDate(task.dueDate)}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-between">
            <button
              onClick={deleteTask}
              className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 font-semibold text-red-600 transition hover:bg-red-50"
            >
              <IconTrash size={20} />
              Hapus Task
            </button>

            <Link
              href={`/dashboard/tasks/${task.id}/edit`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <IconEdit size={20} />
              Edit Task
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}