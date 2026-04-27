const news = [
  {
    cat: "Academics",
    date: "March 2026",
    title: "Class of 2026 receives offers from 38 universities across nine countries",
    read: "4 min read",
  },
  {
    cat: "Event",
    date: "12 April 2026",
    title: "Spring Symposium — open lectures on cities, climate and care",
    read: "Open to the public",
  },
  {
    cat: "Athletics",
    date: "February 2026",
    title: "Horizon Crew take silver at the Lake Geneva Regatta",
    read: "2 min read",
  },
];

export const News = () => {
  return (
    <section id="news" className="py-24 md:py-36">
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow">06 — Journal</p>
            <h2 className="display-serif text-[34px] md:text-5xl lg:text-[56px] leading-[1.05] mt-5">
              From the school this term.
            </h2>
          </div>
          <a href="#" className="text-[12px] tracking-[0.22em] uppercase link-underline text-foreground">
            Read the journal →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-14">
          {news.map((n, i) => (
            <article
              key={n.title}
              className={`group cursor-pointer ${
                i === 0 ? "md:col-span-6" : "md:col-span-3"
              }`}
            >
              <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-muted-foreground">
                <span className="text-gold">{n.cat}</span>
                <span className="h-px w-5 bg-hairline" />
                <span>{n.date}</span>
              </div>
              <div className={`mt-5 overflow-hidden bg-muted ${i === 0 ? "aspect-[16/10]" : "aspect-[4/5]"}`}>
                <div
                  className="w-full h-full group-hover:scale-[1.03] transition-transform duration-[1500ms]"
                  style={{
                    backgroundImage: `linear-gradient(160deg, hsl(var(--ivory-deep)), hsl(var(--secondary)))`,
                  }}
                >
                  <div className="h-full w-full flex items-end p-6">
                    <span className="display-serif text-6xl text-foreground/12">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </div>
              <h3 className={`display-serif leading-snug mt-6 group-hover:text-primary transition-colors duration-500 ${
                i === 0 ? "text-[24px] md:text-[30px]" : "text-[18px] md:text-[20px]"
              }`}>
                {n.title}
              </h3>
              <p className="mt-3 text-[12px] tracking-wide text-muted-foreground">{n.read}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
