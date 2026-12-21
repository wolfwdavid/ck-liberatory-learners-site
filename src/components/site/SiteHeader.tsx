import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { images } from "@/lib/images";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/liberatory-learners-interns", label: "Interns" },
  { to: "/curriculum", label: "Curriculum" },
  { to: "/live-classes", label: "Live Classes" },
  { to: "/recorded-classes", label: "Recorded Classes" },
  { to: "/worksheets", label: "Worksheets" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Liberatory Learners home">
          <img src={images.logo} alt="" className="h-12 w-32 object-contain" />
        </Link>
        <nav className="hidden gap-1.5 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className="rounded-full border-2 border-border px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-secondary"
              activeProps={{ className: "bg-primary text-primary-foreground hover:bg-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <button
          className="rounded-full border-2 border-border p-2 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-2 border-t-2 border-border px-4 py-3 lg:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: true }}
              className="rounded-full border-2 border-border px-4 py-2 font-semibold"
              activeProps={{ className: "bg-primary text-primary-foreground" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
      <svg aria-hidden="true" className="absolute top-full left-0 h-8 w-full overflow-visible" viewBox="0 0 1280 40" preserveAspectRatio="none"><path d="M0 0H1280V8Q1240 48 1200 8T1040 8T880 8T720 8T560 8T400 8T240 8T80 8Q40 48 0 8Z" fill="var(--secondary)" stroke="var(--border)" strokeWidth="2"/><path d="M0 0H1280V0Q1240 40 1200 0T1040 0T880 0T720 0T560 0T400 0T240 0T80 0Q40 40 0 0Z" fill="var(--background)" stroke="var(--border)" strokeWidth="2"/></svg>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <img src={images.logo} alt="" className="h-10 w-10 rounded-full bg-background object-contain p-1" />
          <div>
            <p className="font-display text-lg font-semibold">Liberatory Learners</p>
            <p className="text-sm opacity-80">for playful minds</p>
          </div>
        </div>
        <nav aria-label="Account links" className="flex flex-wrap gap-4 text-sm underline"><Link to="/sign-up">Sign Up With Sawyer</Link><a href="https://www.liberatorylearners.com/customer-account/">Customer Account</a><a href="https://www.liberatorylearners.com/employee-account/">Employee Account</a></nav>
        <p className="text-sm opacity-80">© {new Date().getFullYear()} Liberatory Learners</p>
      </div>
    </footer>
  );
}
