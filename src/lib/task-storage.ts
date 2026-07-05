import type { Task } from "@/types/task";

const TASKS_KEY = "todo-tasks";

const defaultTasks: Task[] = [
  {
    id: "1",
    title: "Mengerjakan halaman Tasks",
    category: "Kuliah",
    dueDate: "2026-07-10",
    status: "active",
    createdAt: "2026-07-05T00:00:00.000Z",
  },
  {
    id: "2",
    title: "Membuat struktur project",
    category: "Project",
    dueDate: "2026-07-08",
    status: "completed",
    createdAt: "2026-07-05T00:00:00.000Z",
  },
  {
    id: "3",
    title: "Membuat halaman Login",
    category: "Project",
    dueDate: "2026-07-12",
    status: "active",
    createdAt: "2026-07-05T00:00:00.000Z",
  },
];

export function getTasks(): Task[] {
  const savedTasks = window.localStorage.getItem(TASKS_KEY);

  if (!savedTasks) {
    window.localStorage.setItem(TASKS_KEY, JSON.stringify(defaultTasks));
    return defaultTasks;
  }

  try {
    return JSON.parse(savedTasks) as Task[];
  } catch {
    return defaultTasks;
  }
}

export function saveTasks(tasks: Task[]) {
  window.localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}