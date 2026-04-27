const steps = [
  { n: "01", t: "Get in touch", d: "Send us an enquiry. We'll reply within two working days with our prospectus and an invitation to visit." },
  { n: "02", t: "Visit the school", d: "Tour the campus, sit in on a class, and meet the head of the relevant section." },
  { n: "03", t: "Apply", d: "A short online application with school reports and a personal note from your child." },
  { n: "04", t: "Assessment", d: "Age-appropriate. For older students, a conversation matters as much as the paper." },
  { n: "05", t: "Decision", d: "Offers within ten working days. We'll walk you through enrolment from there." },
];

export const Admissions = () => {
  return (
    <section id="admissions" className="py-24 md:py-36 bg-secondary">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-8 mb-16">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow">05 — Admissions</p>
            <h2 className="display-serif text-[34px] md:text-5xl lg:text-[56px] leading-[1.05] mt-5">
              Joining Horizon — a straightforward process.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7 self-end">
            <p className="text-[15px] leading-[1.75] text-ink-soft">
              We accept applications throughout the year, with most families joining
              in September. Sophie Laurent and her team will be your point of contact
              from the first email to your child's first day.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center text-[12px] tracking-[0.22em] uppercase bg-foreground text-background px-7 py-[14px] hover:bg-primary transition-colors duration-500">
                Begin Application
              </a>
              <a href="#contact" className="inline-flex items-center text-[12px] tracking-[0.22em] uppercase border border-foreground/80 px-7 py-[14px] hover:bg-foreground hover:text-background transition-all duration-500">
                Request Prospectus
              </a>
            </div>
          </div>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-5 border-t border-hairline">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className={`py-10 md:py-12 md:px-5 first:md:pl-0 last:md:pr-0 ${
                i !== steps.length - 1 ? "md:border-r border-hairline" : ""
              } ${i !== steps.length - 1 ? "border-b md:border-b-0 border-hairline" : ""}`}
            >
              <div className="text-[11px] tracking-[0.25em] uppercase text-gold">{s.n}</div>
              <h3 className="mt-5 display-serif text-[20px] leading-snug">{s.t}</h3>
              <p className="mt-3 text-[13px] leading-[1.7] text-ink-soft">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
