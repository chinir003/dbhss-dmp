import { useState, useEffect } from "react";
import { Menu, X, GraduationCap } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/facilities", label: "Facilities" },
  { to: "/student-life", label: "Student Life" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div
            className={cn(
              "h-10 w-10 rounded-md flex items-center justify-center transition-colors",
              scrolled ? "bg-primary text-primary-foreground" : "bg-background/15 text-background backdrop-blur-sm border border-background/20"
            )}
          >
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-tight">
            <span
              className={cn(
                "font-display text-lg font-semibold transition-colors",
                scrolled ? "text-foreground" : "text-background"
              )}
            >
              Ashford Hall
            </span>
            <span
              className={cn(
                "text-[10px] uppercase tracking-[0.2em] transition-colors",
                scrolled ? "text-muted-foreground" : "text-background/70"
              )}
            >
              Est. 1892 · New Haven
            </span>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                activeProps={{ className: "text-gold!" }}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors relative",
                  "after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full",
                  scrolled ? "text-foreground hover:text-primary" : "text-background/90 hover:text-background"
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button variant="hero" size="sm" asChild>
            <Link to="/admissions">Apply Now</Link>
          </Button>
        </div>

        <button
          className={cn(
            "lg:hidden p-2 rounded-md",
            scrolled ? "text-foreground" : "text-background"
          )}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-background border-t border-border shadow-lg">
          <ul className="px-6 py-6 space-y-4">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="block text-base font-medium text-foreground hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Button variant="hero" className="w-full" asChild>
                <Link to="/admissions" onClick={() => setOpen(false)}>Apply Now</Link>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
