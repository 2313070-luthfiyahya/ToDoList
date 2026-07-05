"use client";

import {
  IconChevronLeft,
  IconChevronRight,
  IconCalendarEvent,
} from "@tabler/icons-react";
import { useEffect, useMemo, useState } from "react";

import { getTasks } from "@/lib/task-storage";
import type { Task } from "@/types/task";

const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function getDateFromString(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);

  return new Date(year, month - 1, day);
}

function isSameDate(firstDate: Date, secondDate: Date) {
  return (
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth() &&
    firstDate.getDate() === secondDate.getDate()
  );
}

function formatFullDate(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function CalendarPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentMonth, setCurrentMonth] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(() => new Date());

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const monthName = new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
  }).format(currentMonth);

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const emptyDays = Array.from({ length: firstDayOfMonth }, () => null);

    const days = Array.from(
      { length: totalDays },
      (_, index) => new Date(year, month, index + 1),
    );

    return [...emptyDays, ...days];
  }, [currentMonth]);

  const selectedDateTasks = tasks.filter((task) =>
    isSameDate(getDateFromString(task.dueDate), selectedDate),
  );

  const changeMonth = (direction: "previous" | "next") => {
    setCurrentMonth((current) => {
      const newMonth = new Date(
        current.getFullYear(),
        current.getMonth() + (direction === "next" ? 1 : -1),
        1,
      );

      return newMonth;
    });
  };

  return (
    <main className="p-5 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">Schedule</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Calendar</h1>
          <p className="mt-2 text-slate-500">
            Lihat deadline task berdasarkan tanggal.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
          <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 md:p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
              <button
                onClick={() => changeMonth("previous")}
                aria-label="Bulan sebelumnya"
                className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"
              >
                <IconChevronLeft size={22} />
              </button>

              <h2 className="text-center text-lg font-bold text-slate-900 md:text-xl">
                {monthName}
              </h2>

              <button
                onClick={() => changeMonth("next")}
                aria-label="Bulan berikutnya"
                className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"
              >
                <IconChevronRight size={22} />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {dayNames.map((day) => (
                <div
                  key={day}
                  className="py-2 text-xs font-bold text-slate-500 md:text-sm"
                >
                  {day}
                </div>
              ))}

              {calendarDays.map((date, index) => {
                if (!date) {
                  return <div key={`empty-${index}`} />;
                }

                const tasksOnDate = tasks.filter((task) =>
                  isSameDate(getDateFromString(task.dueDate), date),
                );

                const isSelected = isSameDate(date, selectedDate);
                const isToday = isSameDate(date, new Date());

                return (
                  <button
                    key={date.toISOString()}
                    onClick={() => setSelectedDate(date)}
                    className={`relative flex min-h-12 flex-col items-center justify-center rounded-lg text-sm font-semibold transition md:min-h-16 ${
                      isSelected
                        ? "bg-blue-600 text-white"
                        : "text-slate-700 hover:bg-blue-50"
                    }`}
                  >
                    <span
                      className={
                        isToday && !isSelected
                          ? "flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-700"
                          : ""
                      }
                    >
                      {date.getDate()}
                    </span>

                    {tasksOnDate.length > 0 && (
                      <span
                        className={`mt-1 h-1.5 w-1.5 rounded-full ${
                          isSelected ? "bg-white" : "bg-blue-600"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          <aside className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 md:p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                <IconCalendarEvent size={24} />
              </div>

              <div>
                <p className="text-sm text-slate-500">Task pada tanggal</p>
                <h2 className="mt-1 font-bold text-slate-900">
                  {formatFullDate(selectedDate)}
                </h2>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {selectedDateTasks.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 p-5 text-center text-sm text-slate-500">
                  Tidak ada deadline task pada tanggal ini.
                </div>
              ) : (
                selectedDateTasks.map((task) => (
                  <article
                    key={task.id}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p
                          className={`font-semibold ${
                            task.status === "completed"
                              ? "text-slate-400 line-through"
                              : "text-slate-800"
                          }`}
                        >
                          {task.title}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          {task.category}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                          task.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {task.status === "completed" ? "Selesai" : "Aktif"}
                      </span>
                    </div>
                  </article>
                ))
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}