import lifeImg from "@/assets/student-experience.jpg";

const items = [
  { t: "Model United Nations", d: "Annual delegations to The Hague and Geneva." },
  { t: "Exchange Programme", d: "Term placements with eleven partner schools." },
  { t: "Robotics Club", d: "FIRST Global finalists, 2022 and 2024." },
  { t: "Music Ensemble", d: "Strings, choir and a jazz band that meets on Fridays." },
  { t: "Debate Society", d: "Oxford-style debates each Thursday evening." },
  { t: "Service Projects", d: "Student-led work in Geneva and abroad." },
];

export const StudentLife = () => {
  return (
    <section id="life" className="relative py-24 md:py-36 bg-primary text-primary-foreground overflow-hidden">
      <div className="container-editorial relative">
        <div className="grid grid-cols-12 gap-8 mb-16">
          <div className="col-span-12 lg:col-span-6">
            <p className="text-[11px] tracking-[0.22em] uppercase text-primary-foreground/55">
              04 — Student Life
            </p>
            <h2 className="display-serif text-[34px] md:text-5xl lg:text-[56px] leading-[1.05] mt-5">
              What happens between the lessons.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-[15px] leading-[1.75] text-primary-foreground/75">
              The day doesn't stop at three o'clock. Students choose from more than forty
              clubs and activities — most of them, in truth, started by the students themselves.
            </p>
          </div>
        </div>

        <div className="overflow-hidden mb-16">
          <img
            src={lifeImg}
            alt="Students at Horizon"
            loading="lazy"
            width={1920}
            height={1080}
            className="w-full h-[320px] md:h-[460px] object-cover hover:scale-[1.02] transition-transform duration-[1800ms]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12">
          {items.map((it, i) => (
            <div key={it.t} className="border-t border-primary-foreground/15 py-7 group">
              <div className="flex items-baseline gap-5">
                <span className="text-[11px] tracking-[0.22em] text-gold/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="display-serif text-[22px] md:text-[26px] leading-tight">{it.t}</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-primary-foreground/70">
                    {it.d}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
