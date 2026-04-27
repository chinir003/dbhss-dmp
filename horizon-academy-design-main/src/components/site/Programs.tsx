const programs = [
  {
    no: "01",
    title: "Primary School",
    ages: "Ages 5 – 11",
    framework: "IB Primary Years",
    body: "The early years should feel a little like wonder. Reading, numeracy and inquiry sit alongside art, music and time outdoors.",
    pillars: ["Bilingual French / English", "Studio art & music", "Weekly forest school"],
  },
  {
    no: "02",
    title: "Middle School",
    ages: "Ages 11 – 16",
    framework: "Cambridge IGCSE",
    body: "Students take on real subjects with real depth — and learn to write, present and argue for what they believe.",
    pillars: ["18 IGCSE subjects", "Design & engineering", "Community service"],
  },
  {
    no: "03",
    title: "Diploma",
    ages: "Ages 16 – 18",
    framework: "IB Diploma Programme",
    body: "Two years of focused study, an extended essay, and one-to-one university guidance — wherever in the world they choose to go.",
    pillars: ["Extended Essay", "Theory of Knowledge", "University counselling"],
  },
];

export const Programs = () => {
  return (
    <section id="programs" className="py-24 md:py-36 bg-secondary">
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <p className="eyebrow">02 — Programmes</p>
            <h2 className="display-serif text-[34px] md:text-5xl lg:text-[56px] leading-[1.05] mt-5 max-w-2xl">
              Three stages.<br />One continuous education.
            </h2>
          </div>
          <p className="text-[14px] text-ink-soft max-w-sm leading-[1.7]">
            Children move through Horizon at their own pace, taught by specialists from
            the moment they arrive. Most stay with us until graduation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-hairline">
          {programs.map((p, i) => (
            <article
              key={p.title}
              className={`group relative py-12 md:py-14 md:px-8 first:md:pl-0 last:md:pr-0 ${
                i !== programs.length - 1 ? "md:border-r border-hairline" : ""
              } ${i !== programs.length - 1 ? "border-b md:border-b-0 border-hairline" : ""}`}
            >
              <div className="flex items-baseline justify-between mb-8">
                <span className="text-[11px] tracking-[0.25em] uppercase text-gold">{p.no}</span>
                <span className="text-[10px] tracking-[0.28em] uppercase text-muted-foreground">
                  {p.framework}
                </span>
              </div>

              <h3 className="display-serif text-[28px] md:text-[34px] leading-tight">{p.title}</h3>
              <p className="mt-2 text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
                {p.ages}
              </p>

              <p className="mt-7 text-[14px] leading-[1.75] text-ink-soft">{p.body}</p>

              <ul className="mt-8 space-y-2.5">
                {p.pillars.map((pi) => (
                  <li key={pi} className="text-[13px] flex items-center gap-3 text-foreground/85">
                    <span className="h-px w-3 bg-gold" />
                    {pi}
                  </li>
                ))}
              </ul>

              <a
                href="#admissions"
                className="mt-10 inline-block text-[11px] tracking-[0.28em] uppercase link-underline text-foreground"
              >
                Learn more →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
