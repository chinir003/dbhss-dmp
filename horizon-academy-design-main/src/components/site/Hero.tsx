import heroImg from "@/assets/hero-campus.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden text-ivory">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Horizon International Academy campus"
          width={1920}
          height={1080}
          className="h-full w-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-[hsl(160_25%_8%/0.5)]" />
      </div>

      <div className="relative z-10 container-editorial flex min-h-[100svh] flex-col justify-between pt-32 pb-14">
        <div className="flex items-center gap-4 text-[11px] tracking-[0.28em] uppercase opacity-85 animate-fade-in">
          <span>Geneva</span>
          <span className="h-px w-8 bg-ivory/50" />
          <span>Founded 2012</span>
        </div>

        <div className="max-w-3xl animate-fade-in" style={{ animationDelay: "180ms" }}>
          <h1 className="display-serif text-[40px] sm:text-[58px] md:text-[78px] lg:text-[96px] leading-[1.02]">
            A school where curiosity<br />
            <span className="italic font-light text-ivory/95">finds its place.</span>
          </h1>
          <p className="mt-8 max-w-lg text-[15px] leading-[1.7] text-ivory/85">
            Horizon is a small international school in Geneva — IB and Cambridge taught,
            with teachers who know every student by name.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#admissions"
              className="inline-flex items-center text-[12px] tracking-[0.22em] uppercase bg-ivory text-ink px-7 py-[14px] hover:bg-ivory/90 transition-colors duration-500"
            >
              Apply Now
            </a>
            <a
              href="#programs"
              className="inline-flex items-center text-[12px] tracking-[0.22em] uppercase text-ivory/90 hover:text-ivory link-underline"
            >
              Explore Programmes →
            </a>
          </div>
        </div>

        <div className="flex items-end justify-between text-[10px] tracking-[0.28em] uppercase opacity-75 animate-fade-in" style={{ animationDelay: "440ms" }}>
          <div className="flex items-center gap-3">
            <span className="inline-block h-10 w-px bg-ivory/50" />
            <span>Scroll</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-ivory/70">
            <span>IB World School</span>
            <span className="h-px w-5 bg-ivory/30" />
            <span>Cambridge International</span>
          </div>
        </div>
      </div>
    </section>
  );
};
