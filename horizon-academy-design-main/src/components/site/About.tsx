import aboutImg from "@/assets/about-students.jpg";

const stats = [
  { k: "480", v: "Students" },
  { k: "54", v: "Nationalities" },
  { k: "12:1", v: "Student–Teacher" },
  { k: "2012", v: "Founded" },
];

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow">01 — The School</p>
            <h2 className="display-serif text-[34px] md:text-5xl lg:text-[56px] leading-[1.05] mt-5">
              A small school with a wide view of the world.
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div className="space-y-5 text-[15px] leading-[1.75] text-ink-soft">
              <p>
                Horizon International Academy is a co-educational day school in Geneva,
                serving families from age 5 to 18. We follow the IB and Cambridge programmes,
                and we keep our classes small on purpose.
              </p>
              <p>
                What sets us apart is less easy to put on a brochure: a faculty who stay
                for years, a community where children are known, and a quiet conviction
                that good teaching still matters most.
              </p>
            </div>
            <a href="#programs" className="mt-8 inline-block text-[12px] tracking-[0.22em] uppercase link-underline text-foreground">
              Read our philosophy →
            </a>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="col-span-12 lg:col-span-7">
            <div className="overflow-hidden">
              <img
                src={aboutImg}
                alt="Students at Horizon International Academy"
                loading="lazy"
                width={1080}
                height={1280}
                className="w-full h-[380px] md:h-[520px] object-cover hover:scale-[1.02] transition-transform duration-[1500ms]"
              />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="hairline mb-8" />
            <dl className="grid grid-cols-2 gap-y-10 gap-x-6">
              {stats.map((s) => (
                <div key={s.v}>
                  <dt className="display-serif text-[44px] md:text-[52px] leading-none">{s.k}</dt>
                  <dd className="mt-2 text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="hairline mt-10" />
            <p className="mt-6 text-[13px] leading-relaxed text-ink-soft italic">
              "We are not the largest school in Geneva. We never wanted to be."
              <span className="block not-italic mt-3 text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
                — Dr. Eleanor Marsh, Head of School
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
