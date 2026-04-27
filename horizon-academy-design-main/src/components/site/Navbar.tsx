import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Campus", href: "#campus" },
  { label: "Student Life", href: "#life" },
  { label: "Admissions", href: "#admissions" },
  { label: "Journal", href: "#news" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-hairline"
          : "bg-transparent"
      )}
    >
      <nav className="container-editorial flex items-center justify-between h-20">
        <a href="#" className="flex items-center gap-3">
          <div className="h-8 w-8 border border-foreground/70 flex items-center justify-center">
            <span className="display-serif text-lg leading-none">H</span>
          </div>
          <div className="leading-tight">
            <div className="text-[12px] font-medium tracking-[0.2em] uppercase">Horizon</div>
            <div className="text-[9px] tracking-[0.28em] uppercase text-muted-foreground">Academy · Geneva</div>
          </div>
        </a>

        <ul className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[13px] tracking-wide text-foreground/80 hover:text-foreground link-underline transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#admissions"
          className="hidden lg:inline-flex items-center text-[12px] tracking-[0.2em] uppercase border border-foreground px-5 py-2.5 hover:bg-foreground hover:text-background transition-all duration-500"
        >
          Apply
        </a>

        <button
          aria-label="Menu"
          className="lg:hidden p-2"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-hairline bg-background">
          <ul className="container-editorial py-6 space-y-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm tracking-wide py-1"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#admissions"
                onClick={() => setOpen(false)}
                className="inline-flex items-center text-[12px] tracking-[0.2em] uppercase border border-foreground px-5 py-2.5"
              >
                Apply
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};
