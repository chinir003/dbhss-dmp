export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-editorial py-20">
        <div className="grid grid-cols-12 gap-8 lg:gap-16">
          <div className="col-span-12 lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 border border-primary-foreground/70 flex items-center justify-center">
                <span className="display-serif text-xl leading-none">H</span>
              </div>
              <div>
                <div className="text-[13px] tracking-[0.18em] uppercase">Horizon</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-primary-foreground/60">Int. Academy</div>
              </div>
            </div>
            <p className="display-serif text-[26px] md:text-[32px] leading-snug mt-10 max-w-md text-primary-foreground/95">
              An international school in Geneva, founded in 2012.
            </p>
          </div>

          <div className="col-span-6 lg:col-span-2">
            <p className="text-[10px] tracking-[0.3em] uppercase text-primary-foreground/50 mb-5">School</p>
            <ul className="space-y-3 text-[13px]">
              <li><a href="#about" className="hover:text-primary-foreground/70 transition">About</a></li>
              <li><a href="#programs" className="hover:text-primary-foreground/70 transition">Programmes</a></li>
              <li><a href="#campus" className="hover:text-primary-foreground/70 transition">Campus</a></li>
              <li><a href="#life" className="hover:text-primary-foreground/70 transition">Student Life</a></li>
            </ul>
          </div>
          <div className="col-span-6 lg:col-span-2">
            <p className="text-[10px] tracking-[0.3em] uppercase text-primary-foreground/50 mb-5">Engage</p>
            <ul className="space-y-3 text-[13px]">
              <li><a href="#admissions" className="hover:text-primary-foreground/70 transition">Admissions</a></li>
              <li><a href="#news" className="hover:text-primary-foreground/70 transition">Journal</a></li>
              <li><a href="#contact" className="hover:text-primary-foreground/70 transition">Visit</a></li>
              <li><a href="#" className="hover:text-primary-foreground/70 transition">Careers</a></li>
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-3">
            <p className="text-[10px] tracking-[0.3em] uppercase text-primary-foreground/50 mb-5">Newsletter</p>
            <p className="text-[13px] leading-relaxed text-primary-foreground/70">
              Quarterly correspondence from the Head of School.
            </p>
            <form className="mt-5 flex border-b border-primary-foreground/30">
              <input
                placeholder="Your email"
                className="flex-1 bg-transparent py-3 text-[13px] focus:outline-none placeholder:text-primary-foreground/40"
              />
              <button className="text-[11px] tracking-[0.25em] uppercase hover:text-primary-foreground/70 transition">
                Join →
              </button>
            </form>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-primary-foreground/15 flex flex-col md:flex-row gap-4 justify-between text-[11px] tracking-wide text-primary-foreground/50">
          <p>© {new Date().getFullYear()} Horizon International Academy. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary-foreground transition">Privacy</a>
            <a href="#" className="hover:text-primary-foreground transition">Safeguarding</a>
            <a href="#" className="hover:text-primary-foreground transition">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
