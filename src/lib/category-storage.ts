import type { Category } from "@/types/category";

const CATEGORIES_KEY = "todo-categories";

const defaultCategories: Category[] = [
  {
    id: "1",
    name: "Kuliah",
    createdAt: "2026-07-05T00:00:00.000Z",
  },
  {
    id: "2",
    name: "Project",
    createdAt: "2026-07-05T00:00:00.000Z",
  },
  {
    id: "3",
    name: "Pribadi",
    createdAt: "2026-07-05T00:00:00.000Z",
  },
];

export function getCategories(): Category[] {
  const savedCategories = window.localStorage.getItem(CATEGORIES_KEY);

  if (!savedCategories) {
    window.localStorage.setItem(
      CATEGORIES_KEY,
      JSON.stringify(defaultCategories),
    );

    return defaultCategories;
  }

  try {
    return JSON.parse(savedCategories) as Category[];
  } catch {
    return defaultCategories;
  }
}

export function saveCategories(categories: Category[]) {
  window.localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
}