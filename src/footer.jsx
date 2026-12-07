function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-3xl px-6 py-10 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a href="#" className="text-xl font-bold tracking-tight text-white">
              Student<span className="text-indigo-400">Hub</span>
            </a>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
              Making student information simple, organized, and easy to manage.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-3 text-sm"
          >
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#support" className="transition hover:text-white">
              Support
            </a>
            <a href="#privacy" className="transition hover:text-white">
              Privacy
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-6 text-center text-xs text-slate-500 sm:text-left">
          © {new Date().getFullYear()} StudentHub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
