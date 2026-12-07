import { useState } from "react";

const initialSchool = {
  name: "StudentHub Secondary School",
  email: "info@studenthub.edu",
  phone: "+1 (555) 010-2024",
  address: "125 School Lane, Springfield",
  academicYear: "2025–2026",
};

const initialAdmin = {
  name: "Jordan Davis",
  email: "jordan.davis@studenthub.edu",
  phone: "+1 (555) 019-4582",
  role: "School administrator",
};

const sections = [
  { id: "school-information", label: "School information", icon: "⌂" },
  { id: "admin-profile", label: "Admin profile", icon: "♙" },
  { id: "notifications", label: "Notifications", icon: "♧" },
  { id: "password", label: "Change password", icon: "⌑" },
  { id: "appearance", label: "Appearance", icon: "◐" },
];

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

function Settings() {
  const [school, setSchool] = useState(initialSchool);
  const [admin, setAdmin] = useState(initialAdmin);
  const [notifications, setNotifications] = useState({
    newStudent: true,
    teacherChanges: true,
    weeklySummary: false,
    productUpdates: false,
  });
  const [theme, setTheme] = useState("Light");
  const [compact, setCompact] = useState(false);
  const [notice, setNotice] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const saveSettings = (event, label) => {
    event.preventDefault();
    setNotice(`${label} saved for this session.`);
  };

  const changePassword = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newPassword = formData.get("new-password");
    const confirmPassword = formData.get("confirm-password");
    if (newPassword !== confirmPassword) {
      setPasswordError("The new passwords do not match.");
      setPasswordMessage("");
      return;
    }

    setPasswordError("");
    setPasswordMessage(
      "The form is valid, but password changes need to be connected to an authentication service.",
    );
    event.currentTarget.reset();
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Workspace preferences
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Settings
          </h1>
          <p className="mt-2 text-slate-500">
            Manage school details, administrator access, and how the portal
            behaves.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="h-fit rounded-xl border border-slate-200 bg-white p-3 shadow-sm lg:sticky lg:top-6">
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Preferences
            </p>
            <nav
              aria-label="Settings sections"
              className="grid grid-cols-2 gap-1 lg:block lg:space-y-1"
            >
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <span className="w-5 text-center text-base" aria-hidden="true">
                    {section.icon}
                  </span>
                  {section.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="space-y-6">
            {notice && (
              <p
                role="status"
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              >
                {notice}
              </p>
            )}

            <section
              id="school-information"
              className="scroll-mt-6 rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <h2 className="font-semibold text-slate-900">
                  School information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Details displayed across your school management portal.
                </p>
              </div>
              <form
                onSubmit={(event) => saveSettings(event, "School information")}
                className="grid gap-5 px-5 py-6 sm:grid-cols-2 sm:px-6"
              >
                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  School name
                  <input
                    required
                    value={school.name}
                    onChange={(event) =>
                      setSchool({ ...school, name: event.target.value })
                    }
                    className={inputClass}
                  />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  School email
                  <input
                    required
                    type="email"
                    value={school.email}
                    onChange={(event) =>
                      setSchool({ ...school, email: event.target.value })
                    }
                    className={inputClass}
                  />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Phone number
                  <input
                    required
                    type="tel"
                    value={school.phone}
                    onChange={(event) =>
                      setSchool({ ...school, phone: event.target.value })
                    }
                    className={inputClass}
                  />
                </label>
                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  School address
                  <input
                    required
                    value={school.address}
                    onChange={(event) =>
                      setSchool({ ...school, address: event.target.value })
                    }
                    className={inputClass}
                  />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Academic year
                  <input
                    required
                    value={school.academicYear}
                    onChange={(event) =>
                      setSchool({ ...school, academicYear: event.target.value })
                    }
                    className={inputClass}
                  />
                </label>
                <div className="flex items-end sm:justify-end">
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:w-auto"
                  >
                    Save school details
                  </button>
                </div>
              </form>
            </section>

            <section
              id="admin-profile"
              className="scroll-mt-6 rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <h2 className="font-semibold text-slate-900">Admin profile</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Update the profile details for the signed-in administrator.
                </p>
              </div>
              <form
                onSubmit={(event) => saveSettings(event, "Admin profile")}
                className="px-5 py-6 sm:px-6"
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                    JD
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{admin.name}</p>
                    <p className="text-sm text-slate-500">{admin.role}</p>
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-medium text-slate-700">
                    Full name
                    <input
                      required
                      value={admin.name}
                      onChange={(event) =>
                        setAdmin({ ...admin, name: event.target.value })
                      }
                      className={inputClass}
                    />
                  </label>
                  <label className="text-sm font-medium text-slate-700">
                    Email address
                    <input
                      required
                      type="email"
                      value={admin.email}
                      onChange={(event) =>
                        setAdmin({ ...admin, email: event.target.value })
                      }
                      className={inputClass}
                    />
                  </label>
                  <label className="text-sm font-medium text-slate-700">
                    Phone number
                    <input
                      type="tel"
                      value={admin.phone}
                      onChange={(event) =>
                        setAdmin({ ...admin, phone: event.target.value })
                      }
                      className={inputClass}
                    />
                  </label>
                  <label className="text-sm font-medium text-slate-700">
                    Role
                    <input
                      value={admin.role}
                      onChange={(event) =>
                        setAdmin({ ...admin, role: event.target.value })
                      }
                      className={inputClass}
                    />
                  </label>
                </div>
                <div className="mt-6 flex justify-end">
                  <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Save profile
                  </button>
                </div>
              </form>
            </section>

            <section
              id="notifications"
              className="scroll-mt-6 rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <h2 className="font-semibold text-slate-900">Notifications</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose which school activity updates you want to receive.
                </p>
              </div>
              <div className="divide-y divide-slate-100 px-5 sm:px-6">
                {[
                  {
                    id: "newStudent",
                    title: "New student enrollment",
                    description: "Get notified when a student is added.",
                  },
                  {
                    id: "teacherChanges",
                    title: "Teacher and class changes",
                    description: "Updates when teacher assignments change.",
                  },
                  {
                    id: "weeklySummary",
                    title: "Weekly school summary",
                    description: "A weekly overview of school records.",
                  },
                  {
                    id: "productUpdates",
                    title: "System announcements",
                    description: "Important updates about the management portal.",
                  },
                ].map((item) => (
                  <label
                    key={item.id}
                    className="flex cursor-pointer items-center justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="block text-sm font-medium text-slate-800">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-sm text-slate-500">
                        {item.description}
                      </span>
                    </span>
                    <input
                      type="checkbox"
                      checked={notifications[item.id]}
                      onChange={(event) =>
                        setNotifications({
                          ...notifications,
                          [item.id]: event.target.checked,
                        })
                      }
                      className="h-4 w-4 shrink-0 accent-indigo-600"
                    />
                  </label>
                ))}
              </div>
              <div className="flex justify-end border-t border-slate-100 px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={() => setNotice("Notification preferences saved for this session.")}
                  className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  Save notifications
                </button>
              </div>
            </section>

            <section
              id="password"
              className="scroll-mt-6 rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <h2 className="font-semibold text-slate-900">Change password</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Use a strong password that you do not use elsewhere.
                </p>
              </div>
              <form onSubmit={changePassword} className="px-5 py-6 sm:px-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                    Current password
                    <input
                      required
                      type="password"
                      name="current-password"
                      autoComplete="current-password"
                      className={inputClass}
                    />
                  </label>
                  <label className="text-sm font-medium text-slate-700">
                    New password
                    <input
                      required
                      minLength={8}
                      type="password"
                      name="new-password"
                      autoComplete="new-password"
                      className={inputClass}
                    />
                  </label>
                  <label className="text-sm font-medium text-slate-700">
                    Confirm new password
                    <input
                      required
                      minLength={8}
                      type="password"
                      name="confirm-password"
                      autoComplete="new-password"
                      className={inputClass}
                    />
                  </label>
                </div>
                {(passwordError || passwordMessage) && (
                  <p
                    role="status"
                    className={`mt-4 text-sm ${passwordError ? "text-rose-600" : "text-amber-700"}`}
                  >
                    {passwordError || passwordMessage}
                  </p>
                )}
                <div className="mt-6 flex justify-end">
                  <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Update password
                  </button>
                </div>
              </form>
            </section>

            <section
              id="appearance"
              className="scroll-mt-6 rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <h2 className="font-semibold text-slate-900">Appearance</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose how you prefer the portal to look.
                </p>
              </div>
              <div className="px-5 py-6 sm:px-6">
                <fieldset>
                  <legend className="text-sm font-medium text-slate-700">
                    Theme
                  </legend>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {["Light", "Dark", "System"].map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={theme === option}
                        onClick={() => setTheme(option)}
                        className={`rounded-lg border p-4 text-left transition ${
                          theme === option
                            ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-100"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <span
                          className={`mb-3 block h-12 rounded-md border ${
                            option === "Dark"
                              ? "border-slate-700 bg-slate-800"
                              : "border-slate-200 bg-white"
                          }`}
                        />
                        <span className="text-sm font-medium text-slate-800">
                          {option}
                        </span>
                      </button>
                    ))}
                  </div>
                </fieldset>
                <label className="mt-6 flex items-center justify-between gap-4 rounded-lg border border-slate-200 p-4">
                  <span>
                    <span className="block text-sm font-medium text-slate-800">
                      Compact tables
                    </span>
                    <span className="mt-1 block text-sm text-slate-500">
                      Reduce row spacing to see more records at once.
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    checked={compact}
                    onChange={(event) => setCompact(event.target.checked)}
                    className="h-4 w-4 accent-indigo-600"
                  />
                </label>
                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setNotice("Appearance preferences saved for this session.")}
                    className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Save appearance
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Settings;
