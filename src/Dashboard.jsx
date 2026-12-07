import { useMemo, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSchoolData } from "./SchoolDataContext";

const navItems = [
  { label: "Overview", icon: "▦", to: "/dashboard" },
  { label: "Students", icon: "♙", to: "/students" },
  { label: "Teachers", icon: "♧", to: "/teachers" },
  { label: "Classes", icon: "▤", to: "/classes" },
  { label: "Attendance", icon: "✓", to: "/attendance" },
  { label: "Reports", icon: "▥", to: "/reports" },
];

function Dashboard() {
  const [search, setSearch] = useState("");
  const { students, teachers, classes } = useSchoolData();
  const filteredStudents = useMemo(
    () => {
      const query = search.toLowerCase();
      return students.filter((student) => {
        const className =
          classes.find((classroom) => classroom.id === student.classId)?.name ??
          "";
        return `${student.name} ${student.id} ${className} ${student.email}`
          .toLowerCase()
          .includes(query);
      });
    },
    [classes, search, students],
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-7">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
            S
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight">Schoolly</p>
            <p className="text-xs text-slate-500">Management portal</p>
          </div>
        </div>
        <div className="px-4 pt-8">
          <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menu
          </p>
          <nav className="mt-3 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                <span className="w-5 text-center text-lg">{item.icon}</span>
                {item.label}
                {item.label === "Students" && (
                  <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                    {students.length}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="mt-auto border-t border-slate-100 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
              JD
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Jordan Davis</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <span className="text-slate-400">⋯</span>
          </div>
        </div>
      </aside>

      <main className="lg:pl-64">
        <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur sm:px-8">
          <div>
            <p className="text-sm text-slate-500">Monday, September 16, 2024</p>
            <h1 className="text-xl font-bold tracking-tight">Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-lg text-slate-600 hover:bg-slate-50"
            >
              ♧
              <span className="absolute right-2 top-2 h-0 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>
            <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700 sm:flex">
              JD
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Good morning, Jordan 👋
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Here’s what’s happening at your school today.
              </p>
            </div>
            <Link
              to="/students"
              className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              ＋ Add new student
            </Link>
          </div>

          <section
            aria-label="School statistics"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {[
              {
                label: "Total students",
                value: students.length,
                change: "Current",
                note: "registered",
                icon: "♙",
                tone: "bg-indigo-50 text-indigo-600",
              },
              {
                label: "Total teachers",
                value: teachers.length,
                change: "Current",
                note: "registered",
                icon: "♧",
                tone: "bg-sky-50 text-sky-600",
              },
              {
                label: "Total classes",
                value: classes.length,
                change: "Current",
                note: "in school",
                icon: "▤",
                tone: "bg-violet-50 text-violet-600",
              },
              {
                label: "Attendance rate",
                value: "94.8%",
                change: "+1.8%",
                note: "from last week",
                icon: "✓",
                tone: "bg-emerald-50 text-emerald-600",
              },
            ].map((stat) => (
              <article
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </span>
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-xl ${stat.tone}`}
                  >
                    {stat.icon}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <p className="text-3xl font-bold tracking-tight">
                    {stat.value}
                  </p>
                </div>
                <p className="mt-2 text-xs">
                  <span className="font-semibold text-emerald-600">
                    {stat.change}
                  </span>
                  <span className="ml-1 text-slate-500">{stat.note}</span>
                </p>
              </article>
            ))}
          </section>

          <section className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <h3 className="font-bold">Recent students</h3>
                <p className="mt-1 text-sm text-slate-500">
                  A quick look at the latest student records.
                </p>
              </div>
              <label className="relative block w-full sm:w-72">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
                  ⌕
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search students..."
                  className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </label>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-700pxtext-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Student</th>
                    <th className="px-6 py-3 font-semibold">Student ID</th>
                    <th className="px-6 py-3 font-semibold">Class</th>
                    <th className="px-6 py-3 font-semibold">Status</th>
                    <th className="px-6 py-3 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700"
                            >
                              {student.name
                                .split(" ")
                                .map((part) => part[0])
                                .slice(0, 2)
                                .join("")}
                            </span>
                            <div>
                              <p className="font-semibold text-slate-800">
                                {student.name}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-500">
                                {student.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          STU-{String(student.id).padStart(4, "0")}
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {classes.find(
                            (classroom) => classroom.id === student.classId,
                          )?.name ?? "Unassigned"}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"
                          >
                            Enrolled
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            type="button"
                            aria-label={`More options for ${student.name}`}
                            className="rounded px-2 text-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                          >
                            ⋯
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-6 py-12 text-center text-slate-500"
                      >
                        No students match “{search}”.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4 text-sm sm:px-6">
              <span className="text-slate-500">
                Showing{" "}
                <span className="font-medium text-slate-700">
                  {filteredStudents.length}
                </span>{" "}
                of {students.length} students
              </span>
              <Link
                to="/students"
                className="font-semibold text-indigo-600 hover:text-indigo-700"
              >
                View all students →
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
