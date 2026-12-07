import { useState } from "react";
import { useSchoolData } from "./SchoolDataContext";

const emptyForm = {
  name: "",
  teacherId: "",
  subjects: "",
  location: "",
};

function Classes() {
  const { classes, students, teachers, saveClass, removeClass } =
    useSchoolData();
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [viewing, setViewing] = useState(null);

  const visibleClasses = classes.filter((classroom) =>
    `${classroom.name} ${classroom.location} ${classroom.subjects.join(" ")}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(true);
  };

  const openEditForm = (classroom) => {
    setEditingId(classroom.id);
    setForm({
      name: classroom.name,
      teacherId: classroom.teacherId ? String(classroom.teacherId) : "",
      subjects: classroom.subjects.join(", "),
      location: classroom.location,
    });
    setViewing(null);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const save = (event) => {
    event.preventDefault();
    saveClass(
      {
        name: form.name.trim(),
        teacherId: form.teacherId ? Number(form.teacherId) : null,
        subjects: form.subjects
          .split(",")
          .map((subject) => subject.trim())
          .filter(Boolean),
        location: form.location.trim(),
      },
      editingId,
    );
    closeForm();
  };

  const deleteClass = (classroom) => {
    if (
      window.confirm(
        `Delete ${classroom.name}? Students in this class will become unassigned.`,
      )
    ) {
      removeClass(classroom.id);
      if (viewing?.id === classroom.id) setViewing(null);
    }
  };

  const teacherName = (teacherId) =>
    teachers.find((teacher) => teacher.id === teacherId)?.fullName ??
    "Not assigned";

  const studentCount = (classId) =>
    students.filter((student) => student.classId === classId).length;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-indigo-600">
              School directory
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Class management
            </h1>
            <p className="mt-2 text-slate-500">
              Manage secondary school classes, class teachers, subjects, and rooms.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddForm}
            className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            + Add class
          </button>
        </header>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                All classes
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {classes.length} {classes.length === 1 ? "class" : "classes"} in
                your school
              </p>
            </div>
            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">Search classes</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400"
              >
                ⌕
              </span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search classes..."
                className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-900pxtext-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Class</th>
                  <th className="px-5 py-3 font-semibold">Class teacher</th>
                  <th className="px-5 py-3 font-semibold">Students</th>
                  <th className="px-5 py-3 font-semibold">Subjects offered</th>
                  <th className="px-5 py-3 font-semibold">Location</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleClasses.map((classroom) => (
                  <tr
                    key={classroom.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 font-semibold text-slate-900">
                      {classroom.name}
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {teacherName(classroom.teacherId)}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                        {studentCount(classroom.id)}
                      </span>
                    </td>
                    <td className="max-w-xs px-5 py-4 text-slate-600">
                      {classroom.subjects.join(", ") || "No subjects listed"}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {classroom.location}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setViewing(classroom)}
                          className="font-medium text-indigo-600 hover:text-indigo-800"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditForm(classroom)}
                          className="font-medium text-slate-600 hover:text-slate-900"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteClass(classroom)}
                          className="font-medium text-rose-600 hover:text-rose-800"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {visibleClasses.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-5 py-12 text-center text-slate-500"
                    >
                      {classes.length === 0
                        ? "No classes yet. Add a class to get started."
                        : "No classes match your search."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeForm();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="class-form-title"
            className="my-6 w-full max-w-2xl rounded-xl bg-white shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h2
                  id="class-form-title"
                  className="text-xl font-bold text-slate-900"
                >
                  {editingId === null ? "Add class" : "Edit class"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Add the class details and choose its class teacher.
                </p>
              </div>
              <button
                type="button"
                onClick={closeForm}
                aria-label="Close"
                className="rounded-md px-2 text-2xl leading-none text-slate-400 hover:text-slate-700"
              >
                ×
              </button>
            </div>
            <form onSubmit={save} className="px-6 py-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-slate-700">
                    Class name
                  </span>
                  <input
                    required
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                    placeholder="e.g. Grade 10 - A"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-slate-700">
                    Class teacher
                  </span>
                  <select
                    value={form.teacherId}
                    onChange={(event) =>
                      setForm({ ...form, teacherId: event.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  >
                    <option value="">Not assigned</option>
                    {teachers.map((teacher) => (
                      <option key={teacher.id} value={teacher.id}>
                        {teacher.fullName}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-slate-700">
                    Subjects offered
                  </span>
                  <input
                    required
                    value={form.subjects}
                    onChange={(event) =>
                      setForm({ ...form, subjects: event.target.value })
                    }
                    placeholder="English, Mathematics, Biology"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                  <span className="mt-1 block text-xs text-slate-500">
                    Separate subjects with commas.
                  </span>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-slate-700">
                    Classroom location
                  </span>
                  <input
                    required
                    value={form.location}
                    onChange={(event) =>
                      setForm({ ...form, location: event.target.value })
                    }
                    placeholder="e.g. Room 204"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </label>
              </div>
              <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  {editingId === null ? "Add class" : "Save changes"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {viewing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setViewing(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="class-detail-title"
            className="w-full max-w-lg rounded-xl bg-white shadow-xl"
          >
            <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h2
                  id="class-detail-title"
                  className="text-xl font-bold text-slate-900"
                >
                  {viewing.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500">Class details</p>
              </div>
              <button
                type="button"
                onClick={() => setViewing(null)}
                aria-label="Close"
                className="rounded-md px-2 text-2xl leading-none text-slate-400 hover:text-slate-700"
              >
                ×
              </button>
            </div>
            <dl className="grid gap-4 px-6 py-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase text-slate-400">
                  Class teacher
                </dt>
                <dd className="mt-1 text-sm text-slate-800">
                  {teacherName(viewing.teacherId)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-slate-400">
                  Students
                </dt>
                <dd className="mt-1 text-sm text-slate-800">
                  {studentCount(viewing.id)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-slate-400">
                  Subjects offered
                </dt>
                <dd className="mt-1 text-sm text-slate-800">
                  {viewing.subjects.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-slate-400">
                  Classroom location
                </dt>
                <dd className="mt-1 text-sm text-slate-800">
                  {viewing.location}
                </dd>
              </div>
            </dl>
            <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-5">
              <button
                type="button"
                onClick={() => deleteClass(viewing)}
                className="mr-auto rounded-lg px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
              >
                Delete
              </button>
              <button
                type="button"
                onClick={() => openEditForm(viewing)}
                className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Edit class
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default Classes;
