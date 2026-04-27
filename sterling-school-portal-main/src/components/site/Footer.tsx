import { GraduationCap, Facebook, Instagram, Twitter, Linkedin, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "@tanstack/react-router";

const exploreLinks = [
  { to: "/about", label: "About Ashford" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/facilities", label: "Facilities" },
  { to: "/student-life", label: "Student Life" },
] as const;

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5 max-w-md">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="h-11 w-11 rounded-md bg-background/10 border border-background/20 flex items-center justify-center">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-xl">Ashford Hall</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-background/60">Est. 1892 · New Haven</div>
              </div>
            </Link>
            <p className="text-primary-foreground/70 leading-relaxed">
              An independent, coeducational K–12 day school where children are
              known, challenged, and loved — and where families find a
              community that lasts long after graduation.
            </p>
            <div className="flex gap-3 mt-8">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Youtube, label: "YouTube" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="h-10 w-10 rounded-full border border-background/20 flex items-center justify-center hover:bg-gold hover:text-primary hover:border-gold transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-gold mb-5">Explore</h4>
            <ul className="space-y-3">
              {exploreLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-primary-foreground/75 hover:text-gold transition-colors text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-display text-sm uppercase tracking-[0.2em] text-gold mb-5">Visit & Contact</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/80">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-gold" />
                <span>120 Ashford Lane<br />New Haven, CT 06511</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-gold" />
                <a href="tel:+12035550142" className="hover:text-gold transition-colors">+1 (203) 555-0142</a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0 text-gold" />
                <a href="mailto:admissions@ashfordhall.edu" className="hover:text-gold transition-colors">admissions@ashfordhall.edu</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/15 flex flex-col md:flex-row justify-between gap-4 text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Ashford Hall School. Accredited by NEASC. An equal opportunity institution.</p>
          <p className="font-display italic">Veritas, Virtus, Vita</p>
        </div>
      </div>
    </footer>
  );
}
