export function Footer() {
  return (
    <footer className="site-footer">
      <p className="font-hand text-xl text-[var(--ink-secondary)]">
        &copy; {new Date().getFullYear()} Priyanshu Raj. Hand-built, no templates were harmed.
      </p>

      <div className="flex items-center gap-6 font-mono-code text-xs text-[var(--ink-secondary)]">
        <a
          href="https://github.com/priyanshuraj20"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[var(--ink)] hover:underline"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/priyanshuraj2005"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[var(--ink)] hover:underline"
        >
          LinkedIn
        </a>
        <a
          href="/resume"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[var(--ink)] hover:underline"
        >
          Resume
        </a>
        <a href="#home" className="hover:text-[var(--ink)] font-semibold">
          Top &uarr;
        </a>
      </div>
    </footer>
  );
}
