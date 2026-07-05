export type TaskStatus = "active" | "completed";

export type Task = {
  id: string;
  title: string;
  category: string;
  dueDate: string;
  status: TaskStatus;
  createdAt: string;
};