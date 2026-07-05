"use client";

import {
  IconCategory,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import { FormEvent, useEffect, useState } from "react";

import {
  getCategories,
  saveCategories,
} from "@/lib/category-storage";
import type { Category } from "@/types/category";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryName, setCategoryName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setCategories(getCategories());
  }, []);

  const handleAddCategory = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = categoryName.trim();

    if (name.length < 2) {
      setError("Nama kategori minimal 2 karakter.");
      return;
    }

    const alreadyExists = categories.some(
      (category) => category.name.toLowerCase() === name.toLowerCase(),
    );

    if (alreadyExists) {
      setError("Kategori tersebut sudah ada.");
      return;
    }

    const newCategory: Category = {
      id: crypto.randomUUID(),
      name,
      createdAt: new Date().toISOString(),
    };

    const updatedCategories = [...categories, newCategory];

    setCategories(updatedCategories);
    saveCategories(updatedCategories);
    setCategoryName("");
    setError("");
  };

  const handleDeleteCategory = (id: string) => {
    const confirmed = window.confirm(
      "Yakin ingin menghapus kategori ini?",
    );

    if (!confirmed) return;

    const updatedCategories = categories.filter(
      (category) => category.id !== id,
    );

    setCategories(updatedCategories);
    saveCategories(updatedCategories);
  };

  return (
    <main className="p-5 md:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">Organization</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Categories
          </h1>
          <p className="mt-2 text-slate-500">
            Kelompokkan task berdasarkan kategori.
          </p>
        </div>

        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 md:p-6">
          <h2 className="text-lg font-bold text-slate-900">
            Tambah Kategori
          </h2>

          <form
            onSubmit={handleAddCategory}
            className="mt-4 flex flex-col gap-3 sm:flex-row"
          >
            <input
              value={categoryName}
              onChange={(event) => {
                setCategoryName(event.target.value);
                setError("");
              }}
              placeholder="Contoh: Pekerjaan"
              className="flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <IconPlus size={20} />
              Tambah
            </button>
          </form>

          {error && (
            <p className="mt-3 text-sm font-medium text-red-600">{error}</p>
          )}
        </section>

        <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 md:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <IconCategory size={24} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Daftar Kategori
              </h2>
              <p className="text-sm text-slate-500">
                Total {categories.length} kategori.
              </p>
            </div>
          </div>

          {categories.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
              Belum ada kategori.
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {categories.map((category) => (
                <article
                  key={category.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                      <IconCategory size={20} />
                    </div>

                    <p className="font-semibold text-slate-800">
                      {category.name}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    aria-label={`Hapus kategori ${category.name}`}
                    className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                  >
                    <IconTrash size={20} />
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}