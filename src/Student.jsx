import { useState } from "react";
import { useSchoolData } from "./SchoolDataContext";

const emptyForm = { name: "", email: "", phone: "", gender: "", age: "", classId: "", address: "" };
const fields = [
  { name: "name", label: "Full name", placeholder: "e.g. Alex Johnson", type: "text" },
  { name: "email", label: "Email address", placeholder: "student@school.edu", type: "email" },
  { name: "phone", label: "Phone number", placeholder: "+1 (555) 000-0000", type: "tel" },
  { name: "age", label: "Age", placeholder: "e.g. 16", type: "number" },
  { name: "address", label: "Home address", placeholder: "Street, city", type: "text" },
];

function Student() {
  const { students, setStudents, classes } = useSchoolData();
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const openForm = (student = null) => {
    setEditingId(student?.id ?? null);
    setForm(
      student
        ? { ...student, classId: student.classId ? String(student.classId) : "" }
        : emptyForm,
    );
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const saveStudent = (event) => {
    event.preventDefault();
    if (editingId !== null) {
      setStudents((current) =>
        current.map((student) =>
          student.id === editingId
            ? {
                ...form,
                classId: form.classId ? Number(form.classId) : null,
                id: editingId,
              }
            : student,
        ),
      );
    } else {
      setStudents((current) => [
        {
          ...form,
          classId: form.classId ? Number(form.classId) : null,
          id: Date.now(),
        },
        ...current,
      ]);
    }
    closeForm();
  };

  const visibleStudents = students.filter((student) =>
    `${student.name} ${student.email} ${classes.find((classroom) => classroom.id === student.classId)?.name ?? ""}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-indigo-600">School administration</p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Student records</h1>
            <p className="mt-2 text-slate-500">Manage student information and enrollment details.</p>
          </div>
          <button onClick={() => openForm()} className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
            <span className="text-lg leading-none">+</span> Add student
          </button>
        </header>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-slate-900">All students</h2>
              <p className="mt-1 text-sm text-slate-500">{students.length} registered {students.length === 1 ? "student" : "students"}</p>
            </div>
            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">Search students</span>
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">⌕</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students..." className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-900px text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Student</th>
                  <th className="px-5 py-3.5 font-semibold">Contact</th>
                  <th className="px-5 py-3.5 font-semibold">Gender / age</th>
                  <th className="px-5 py-3.5 font-semibold">Class</th>
                  <th className="px-5 py-3.5 font-semibold">Home address</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleStudents.map((student) => (
                  <tr key={student.id} className="transition hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-semibold text-indigo-700">{student.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div>
                        <span className="font-semibold text-slate-800">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4"><div className="text-slate-700">{student.email}</div><div className="mt-1 text-xs text-slate-500">{student.phone}</div></td>
                    <td className="px-5 py-4 text-slate-600">{student.gender}, {student.age}</td>
                    <td className="px-5 py-4"><span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">{classes.find((classroom) => classroom.id === student.classId)?.name ?? "Unassigned"}</span></td>
                    <td className="max-w-200px truncate px-5 py-4 text-slate-600" title={student.address}>{student.address}</td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openForm(student)} className="rounded-md px-2.5 py-1.5 font-medium text-indigo-600 hover:bg-indigo-50">Edit</button>
                        <button onClick={() => setStudents((current) => current.filter((item) => item.id !== student.id))} className="rounded-md px-2.5 py-1.5 font-medium text-rose-600 hover:bg-rose-50">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {visibleStudents.length === 0 && <tr><td colSpan="6" className="px-5 py-12 text-center text-slate-500">No students found. Try another search or add a student.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) closeForm(); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="student-form-title" className="my-8 w-full max-w-2xl rounded-xl bg-white shadow-xl">
            <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
              <div><h2 id="student-form-title" className="text-xl font-bold text-slate-900">{editingId !== null ? "Edit student" : "Add a student"}</h2><p className="mt-1 text-sm text-slate-500">Enter the student’s information below.</p></div>
              <button onClick={closeForm} aria-label="Close form" className="rounded-md px-2 py-1 text-xl leading-none text-slate-400 hover:bg-slate-100 hover:text-slate-700">×</button>
            </div>
            <form onSubmit={saveStudent} className="p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map((field) => (
                  <label key={field.name} className={`block ${field.name === "address" ? "sm:col-span-2" : ""}`}>
                    <span className="mb-1.5 block text-sm font-medium text-slate-700">{field.label}</span>
                    <input required name={field.name} type={field.type} min={field.type === "number" ? "1" : undefined} value={form[field.name]} onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))} placeholder={field.placeholder} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
                  </label>
                ))}
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-slate-700">Class</span>
                  <select name="classId" value={form.classId} onChange={(event) => setForm((current) => ({ ...current, classId: event.target.value }))} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
                    <option value="">Not assigned</option>
                    {classes.map((classroom) => (
                      <option key={classroom.id} value={classroom.id}>{classroom.name}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-slate-700">Gender</span>
                  <select required name="gender" value={form.gender} onChange={(event) => setForm((current) => ({ ...current, gender: event.target.value }))} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
                    <option value="" disabled>Select gender</option><option>Female</option><option>Male</option><option>Non-binary</option><option>Prefer not to say</option>
                  </select>
                </label>
              </div>
              <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button type="button" onClick={closeForm} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">{editingId !== null ? "Save changes" : "Add student"}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

export default Student;
