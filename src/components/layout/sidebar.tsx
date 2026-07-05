"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconCalendar,
  IconCategory,
  IconChartBar,
  IconChecklist,
  IconLayoutDashboard,
  IconUser,
} from "@tabler/icons-react";

const menuItems = [
  { label: "Dashboard", href: "/dashboard", icon: IconLayoutDashboard },
  { label: "Tasks", href: "/dashboard/tasks", icon: IconChecklist },
  { label: "Categories", href: "/dashboard/categories", icon: IconCategory },
  { label: "Calendar", href: "/dashboard/calendar", icon: IconCalendar },
  { label: "Reports", href: "/dashboard/reports", icon: IconChartBar },
  { label: "Profile", href: "/dashboard/profile", icon: IconUser },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-slate-200 bg-white lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">
          TD
        </div>

        <div>
          <p className="font-bold text-slate-900">Todo App</p>
          <p className="text-xs text-slate-500">Task Manager</p>
        </div>
      </div>

      <nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:flex-col lg:overflow-visible">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/dashboard"
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}