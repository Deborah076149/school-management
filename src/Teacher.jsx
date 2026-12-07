import { useState } from "react";
import { useSchoolData } from "./SchoolDataContext";

const emptyTeacher = {
  fullName: "",
  email: "",
  phone: "",
  gender: "",
  subject: "",
  qualification: "",
  classId: "",
  address: "",
};

const fields = [
  {
    name: "fullName",
    label: "Full name (without title)",
    placeholder: "e.g. Alex Morgan",
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "name@school.edu",
  },
  {
    name: "phone",
    label: "Phone number",
    type: "tel",
    placeholder: "+1 (555) 000-0000",
  },
  { name: "subject", label: "Subject taught", placeholder: "e.g. Mathematics" },
  {
    name: "qualification",
    label: "Qualification",
    placeholder: "e.g. M.Sc. Mathematics",
  },
];

const withoutTitle = (fullName) =>
  fullName.trim().replace(/^(?:Mr\.?|Mrs\.?)\s*/i, "");

const withTitle = (fullName, gender) => {
  const name = withoutTitle(fullName);
  const title = gender === "Female" ? "Mrs." : gender === "Male" ? "Mr." : "";
  return name ? (title ? `${title} ${name}` : name) : "";
};

const initialsFor = (fullName) =>
  fullName
    .replace(/^(?:Mr\.?|Mrs\.?)\s*/i, "")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

function Teacher() {
  const { teachers, setTeachers, classes, assignTeacher, removeTeacher } =
    useSchoolData();
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyTeacher);

  const filteredTeachers = teachers.filter((teacher) =>
    `${withTitle(teacher.fullName, teacher.gender)} ${teacher.email} ${teacher.subject} ${classes.find((classroom) => classroom.teacherId === teacher.id)?.name ?? ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyTeacher);
    setFormOpen(true);
  };

  const openEditForm = (teacher) => {
    setEditingId(teacher.id);
    const assignedClass = classes.find(
      (classroom) => classroom.teacherId === teacher.id,
    );
    setForm({
      ...teacher,
      fullName: withoutTitle(teacher.fullName),
      classId: assignedClass ? String(assignedClass.id) : "",
    });
    setViewing(null);
    setFormOpen(true);
  };

  const saveTeacher = (event) => {
    event.preventDefault();
    const namedForm = {
      ...form,
      fullName: withTitle(form.fullName, form.gender),
    };
    const teacherId = editingId ?? Date.now();
    const { classId, ...teacherDetails } = namedForm;
    if (editingId !== null) {
      setTeachers((current) =>
        current.map((teacher) =>
          teacher.id === editingId
            ? { ...teacherDetails, id: editingId }
            : teacher,
        ),
      );
    } else {
      setTeachers((current) => [
        ...current,
        { ...teacherDetails, id: teacherId },
      ]);
    }
    assignTeacher(teacherId, classId ? Number(classId) : null);
    setFormOpen(false);
    setForm(emptyTeacher);
  };

  const deleteTeacher = (teacher) => {
    if (
      window.confirm(
        `Delete ${withTitle(teacher.fullName, teacher.gender)}'s record?`,
      )
    ) {
      removeTeacher(teacher.id);
      if (viewing?.id === teacher.id) setViewing(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-indigo-600">
              School directory
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Teacher records
            </h1>
            <p className="mt-2 text-slate-500">
              Manage your teachers and their classroom assignments.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <span aria-hidden="true" className="text-lg leading-none">
              +
            </span>{" "}
            Add teacher
          </button>
        </div>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                All teachers
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {teachers.length}{" "}
                {teachers.length === 1 ? "teacher" : "teachers"} in your
                directory
              </p>
            </div>
            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">Search teachers</span>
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
                placeholder="Search teachers..."
                className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-780px text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Teacher</th>
                  <th className="px-5 py-3 font-semibold">Subject</th>
                  <th className="px-5 py-3 font-semibold">Class</th>
                  <th className="px-5 py-3 font-semibold">Phone number</th>
                  <th className="px-5 py-3 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTeachers.map((teacher) => (
                  <tr
                    key={teacher.id}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                          {initialsFor(teacher.fullName)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">
                            {withTitle(teacher.fullName, teacher.gender)}
                          </p>
                          <p className="mt-0.5 text-slate-500">
                            {teacher.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {teacher.subject}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                        {classes.find(
                          (classroom) => classroom.teacherId === teacher.id,
                        )?.name ?? "Not assigned"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {teacher.phone}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setViewing(teacher)}
                          className="font-medium text-indigo-600 hover:text-indigo-800"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditForm(teacher)}
                          className="font-medium text-slate-600 hover:text-slate-900"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteTeacher(teacher)}
                          className="font-medium text-rose-600 hover:text-rose-800"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredTeachers.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-12 text-center text-slate-500"
                    >
                      No teachers found. Try another search or add a teacher.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {(formOpen || viewing) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setFormOpen(false);
              setViewing(null);
            }
          }}
        >
          {formOpen ? (
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="teacher-form-title"
              className="my-6 w-full max-w-2xl rounded-xl bg-white shadow-xl"
            >
              <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
                <div>
                  <h2
                    id="teacher-form-title"
                    className="text-xl font-bold text-slate-900"
                  >
                    {editingId !== null ? "Edit teacher" : "Add teacher"}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Enter the teacher's information below.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  aria-label="Close"
                  className="rounded-md px-2 text-2xl leading-none text-slate-400 hover:text-slate-700"
                >
                  ×
                </button>
              </div>
              <form onSubmit={saveTeacher} className="px-6 py-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  {fields.map((field) => (
                    <label key={field.name} className="block">
                      <span className="mb-1.5 block text-sm font-medium text-slate-700">
                        {field.label} <span className="text-rose-500">*</span>
                      </span>
                      <input
                        required
                        type={field.type || "text"}
                        value={form[field.name]}
                        onChange={(event) =>
                          setForm({ ...form, [field.name]: event.target.value })
                        }
                        placeholder={field.placeholder}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                      />
                    </label>
                  ))}
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-slate-700">
                      Gender <span className="text-rose-500">*</span>
                    </span>
                    <select
                      required
                      value={form.gender}
                      onChange={(event) =>
                        setForm({ ...form, gender: event.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    >
                      <option value="" disabled>
                        Select gender
                      </option>
                      <option>Female</option>
                      <option>Male</option>
                      <option>Non-binary</option>
                      <option>Prefer not to say</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-slate-700">
                      Class assignment
                    </span>
                    <select
                      value={form.classId}
                      onChange={(event) =>
                        setForm({ ...form, classId: event.target.value })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    >
                      <option value="">Not assigned</option>
                      {classes.map((classroom) => (
                        <option key={classroom.id} value={classroom.id}>
                          {classroom.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-sm font-medium text-slate-700">
                      Home address <span className="text-rose-500">*</span>
                    </span>
                    <textarea
                      required
                      rows="2"
                      value={form.address}
                      onChange={(event) =>
                        setForm({ ...form, address: event.target.value })
                      }
                      placeholder="Street, city, state"
                      className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                  </label>
                </div>
                <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    {editingId !== null ? "Save changes" : "Add teacher"}
                  </button>
                </div>
              </form>
            </section>
          ) : (
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="teacher-detail-title"
              className="w-full max-w-lg rounded-xl bg-white shadow-xl"
            >
              <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
                <div>
                  <h2
                    id="teacher-detail-title"
                    className="text-xl font-bold text-slate-900"
                  >
                    Teacher details
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Complete record information
                  </p>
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
              <div className="px-6 py-5">
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                    {initialsFor(viewing.fullName)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {withTitle(viewing.fullName, viewing.gender)}
                    </h3>
                    <p className="text-sm text-slate-500">{viewing.subject}</p>
                  </div>
                </div>
                <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                  {[
                    ["Email address", viewing.email],
                    ["Phone number", viewing.phone],
                    ["Gender", viewing.gender],
                    ["Subject taught", viewing.subject],
                    ["Qualification", viewing.qualification],
                    [
                      "Class",
                      classes.find(
                        (classroom) => classroom.teacherId === viewing.id,
                      )?.name ?? "Not assigned",
                    ],
                    ["Home address", viewing.address],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className={
                        label === "Home address" ? "sm:col-span-2" : ""
                      }
                    >
                      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        {label}
                      </dt>
                      <dd className="mt-1 break-words; text-sm text-slate-800">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => deleteTeacher(viewing)}
                    className="mr-auto rounded-lg px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewing(null)}
                    className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditForm(viewing)}
                    className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    Edit teacher
                  </button>
                </div>
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
}

export default Teacher;
