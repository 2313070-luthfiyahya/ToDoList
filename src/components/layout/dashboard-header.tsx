"use client";

import { useRouter } from "next/navigation";
import { IconLogout, IconUserCircle } from "@tabler/icons-react";

import { signOutUser } from "@/lib/auth-storage";

export default function DashboardHeader() {
  const router = useRouter();

  const handleLogout = () => {
    const isConfirmed = window.confirm("Yakin ingin keluar?");

    if (!isConfirmed) return;

    signOutUser();
    router.push("/login");
  };

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-8">
      <div>
        <p className="text-sm text-slate-500">Selamat datang kembali</p>
        <h2 className="font-bold text-slate-900">Dashboard Todo App</h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 text-sm font-medium text-slate-700 sm:flex">
          <IconUserCircle size={24} className="text-blue-600" />
          User
        </div>

        <button
          type="button"
          onClick={handleLogout}
          aria-label="Keluar"
          className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
        >
          <IconLogout size={20} />
        </button>
      </div>
    </header>
  );
}