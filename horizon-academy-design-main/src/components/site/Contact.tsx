export const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-36">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow">07 — Visit</p>
            <h2 className="display-serif text-[34px] md:text-5xl lg:text-[56px] leading-[1.05] mt-5">
              Come and see the school.
            </h2>
            <p className="mt-7 text-[15px] leading-[1.75] text-ink-soft max-w-md">
              The best way to know whether Horizon is right for your family is to visit.
              We host families by appointment, Monday to Friday.
            </p>

            <dl className="mt-10 space-y-7">
              <div>
                <dt className="text-[10px] tracking-[0.28em] uppercase text-muted-foreground">Campus</dt>
                <dd className="mt-2 text-[15px] leading-relaxed">
                  14 Avenue des Horizons<br />1206 Geneva, Switzerland
                </dd>
              </div>
              <div className="hairline" />
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <dt className="text-[10px] tracking-[0.28em] uppercase text-muted-foreground">Admissions</dt>
                  <dd className="mt-2 text-[14px]">+41 22 555 0140</dd>
                  <dd className="mt-1 text-[14px] text-ink-soft">admissions@horizon.edu</dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.28em] uppercase text-muted-foreground">General</dt>
                  <dd className="mt-2 text-[14px]">+41 22 555 0100</dd>
                  <dd className="mt-1 text-[14px] text-ink-soft">hello@horizon.edu</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div className="aspect-[4/3] w-full overflow-hidden border border-hairline">
              <iframe
                title="Horizon International Academy location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=6.10%2C46.19%2C6.18%2C46.23&amp;layer=mapnik"
                className="w-full h-full grayscale-[0.4] contrast-[0.95]"
                loading="lazy"
              />
            </div>
            <form className="mt-8 grid grid-cols-2 gap-5">
              <input
                placeholder="Full name"
                className="col-span-2 md:col-span-1 bg-transparent border-0 border-b border-foreground/25 py-3 text-[14px] focus:outline-none focus:border-primary placeholder:text-muted-foreground"
              />
              <input
                placeholder="Email"
                type="email"
                className="col-span-2 md:col-span-1 bg-transparent border-0 border-b border-foreground/25 py-3 text-[14px] focus:outline-none focus:border-primary placeholder:text-muted-foreground"
              />
              <textarea
                placeholder="Tell us a little about your family"
                rows={3}
                className="col-span-2 bg-transparent border-0 border-b border-foreground/25 py-3 text-[14px] focus:outline-none focus:border-primary placeholder:text-muted-foreground resize-none"
              />
              <button
                type="submit"
                className="col-span-2 mt-3 inline-flex items-center justify-self-start text-[12px] tracking-[0.22em] uppercase bg-primary text-primary-foreground px-7 py-[14px] hover:bg-foreground transition-colors duration-500"
              >
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
