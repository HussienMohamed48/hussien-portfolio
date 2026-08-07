import { Github, Linkedin, Mail } from "lucide-react";
import { PERSONAL_INFO, NAV_LINKS } from "../../constants/info";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200 dark:border-slate-800 py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <a
              href="#home"
              className="font-mono text-lg font-semibold text-slate-900 dark:text-white"
            >
              H<span className="text-primary dark:text-accent">.</span>M
            </a>
            <p className="max-w-xs text-center text-sm text-slate-500 dark:text-slate-500 sm:text-left">
              Full Stack Developer, Front-End focused, building modern web
              experiences one component at a time.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 sm:justify-end">
            {NAV_LINKS.slice(0, 6).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-500 dark:text-slate-500 hover:text-primary dark:hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse items-center gap-4 border-t border-slate-200 dark:border-slate-800 pt-6 sm:flex-row sm:justify-between">
          <p className="font-mono text-xs text-slate-500 dark:text-slate-500">
            &copy; {year} Designed &amp; Developed by {PERSONAL_INFO.name}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="text-slate-500 dark:text-slate-500 hover:text-primary dark:hover:text-accent transition-colors"
            >
              <Mail size={16} aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-500 dark:text-slate-500 hover:text-primary dark:hover:text-accent transition-colors"
            >
              <Github size={16} aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-500 dark:text-slate-500 hover:text-primary dark:hover:text-accent transition-colors"
            >
              <Linkedin size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
