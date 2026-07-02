import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{ borderColor: "var(--color-border)" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p
          className="text-sm"
          style={{ color: "var(--color-ink-secondary)" }}
        >
          &copy; {year} Clive Moyo
        </p>

        <div className="flex items-center gap-6">
          <Link
            href="https://www.linkedin.com/in/clive-m-49ab51162/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors duration-150 cursor-pointer"
            style={{ color: "var(--color-ink-secondary)" }}
            aria-label="LinkedIn profile"
          >
            LinkedIn
          </Link>
          <Link
            href="mailto:moyo.clive22@gmail.com"
            className="text-sm transition-colors duration-150 cursor-pointer"
            style={{ color: "var(--color-ink-secondary)" }}
          >
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
