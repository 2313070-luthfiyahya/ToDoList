"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconArrowLeft, IconDeviceFloppy } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { getTasks, saveTasks } from "@/lib/task-storage";
import type { Task } from "@/types/task";

const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Judul task minimal terdiri dari 3 karakter."),
  category: z
    .string()
    .trim()
    .min(2, "Kategori minimal terdiri dari 2 karakter."),
  dueDate: z.string().min(1, "Pilih deadline task terlebih dahulu."),
});

type TaskFormValues = z.infer<typeof taskSchema>;

export default function EditTaskPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [task, setTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
  });

  useEffect(() => {
    const currentTasks = getTasks();
    const selectedTask = currentTasks.find((item) => item.id === params.id);

    if (selectedTask) {
      setTask(selectedTask);
      reset({
        title: selectedTask.title,
        category: selectedTask.category,
        dueDate: selectedTask.dueDate,
      });
    }

    setIsLoading(false);
  }, [params.id, reset]);

  const onSubmit = async (data: TaskFormValues) => {
    if (!task) return;

    const updatedTask: Task = {
      ...task,
      title: data.title,
      category: data.category,
      dueDate: data.dueDate,
    };

    const updatedTasks = getTasks().map((item) =>
      item.id === task.id ? updatedTask : item,
    );

    saveTasks(updatedTasks);
    router.push(`/dashboard/tasks/${task.id}`);
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-slate-50 px-5 py-8 md:px-10">
        <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 text-center text-slate-500 shadow-sm ring-1 ring-slate-200">
          Memuat task...
        </div>
      </main>
    );
  }

  if (!task) {
    return (
      <main className="min-h-screen bg-slate-50 px-5 py-8 md:px-10">
        <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
          <h1 className="text-2xl font-bold text-slate-900">
            Task tidak ditemukan
          </h1>

          <Link
            href="/dashboard/tasks"
            className="mt-6 inline-flex rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white"
          >
            Kembali ke My Tasks
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-8 md:px-10">
      <div className="mx-auto max-w-2xl">
        <Link
          href={`/dashboard/tasks/${task.id}`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600"
        >
          <IconArrowLeft size={18} />
          Kembali ke Detail Task
        </Link>

        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:p-8">
          <p className="text-sm font-medium text-blue-600">Tasks</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Edit Task
          </h1>
          <p className="mt-2 text-slate-500">
            Perbarui detail task kamu.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="title"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Judul Task
              </label>
              <input
                id="title"
                type="text"
                {...register("title")}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
              {errors.title && (
                <p className="mt-2 text-sm text-red-600">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Kategori
              </label>
              <input
                id="category"
                type="text"
                {...register("category")}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
              {errors.category && (
                <p className="mt-2 text-sm text-red-600">
                  {errors.category.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="dueDate"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Deadline
              </label>
              <input
                id="dueDate"
                type="date"
                {...register("dueDate")}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
              {errors.dueDate && (
                <p className="mt-2 text-sm text-red-600">
                  {errors.dueDate.message}
                </p>
              )}
            </div>

            <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
              <Link
                href={`/dashboard/tasks/${task.id}`}
                className="rounded-lg px-5 py-3 text-center font-semibold text-slate-600 hover:bg-slate-100"
              >
                Batal
              </Link>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                <IconDeviceFloppy size={20} />
                {isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}