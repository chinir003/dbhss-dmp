import labs from "@/assets/facility-labs.jpg";
import arts from "@/assets/facility-arts.jpg";
import sports from "@/assets/facility-sports.jpg";

const facilities = [
  {
    img: labs,
    tag: "Sciences",
    title: "Labs that invite a closer look",
    body: "Our science wing was rebuilt in 2021. Eleven specialist labs — biology, chemistry, physics and computer science — used by every year group, not only the seniors.",
  },
  {
    img: arts,
    tag: "The Arts",
    title: "Studios for hands and minds",
    body: "Painting, ceramics, photography and design share the upper floor of the Atelier building. The 280-seat Auditorium hosts our termly concerts and the school play.",
  },
  {
    img: sports,
    tag: "Athletics",
    title: "Sport, the everyday kind",
    body: "Two indoor courts, a 25-metre pool, and the lake a ten-minute walk away. Skiing in winter, sailing in summer — sport here is part of how we live, not a programme on a page.",
  },
];

export const Campus = () => {
  return (
    <section id="campus" className="py-24 md:py-36">
      <div className="container-editorial">
        <div className="grid grid-cols-12 gap-8 mb-16">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow">03 — Campus</p>
            <h2 className="display-serif text-[34px] md:text-5xl lg:text-[56px] leading-[1.05] mt-5">
              A campus you can walk in twenty minutes — and still find something new.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-[14px] leading-[1.75] text-ink-soft">
              Set on six hectares above the lake, our campus is built around a courtyard
              and a row of plane trees planted the year the school opened.
            </p>
          </div>
        </div>

        <div className="space-y-24 md:space-y-28">
          {facilities.map((f, i) => (
            <article
              key={f.title}
              className={`grid grid-cols-12 gap-8 lg:gap-12 items-center ${
                i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="col-span-12 lg:col-span-7">
                <div className="overflow-hidden">
                  <img
                    src={f.img}
                    alt={f.title}
                    loading="lazy"
                    width={1280}
                    height={1600}
                    className="w-full h-[360px] md:h-[520px] object-cover hover:scale-[1.02] transition-transform duration-[1800ms]"
                  />
                </div>
              </div>
              <div className="col-span-12 lg:col-span-4 lg:col-start-9">
                <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
                  {String(i + 1).padStart(2, "0")} · {f.tag}
                </p>
                <h3 className="display-serif text-[26px] md:text-[34px] mt-4 leading-tight">{f.title}</h3>
                <p className="mt-5 text-[14px] leading-[1.75] text-ink-soft">{f.body}</p>
                <div className="hairline mt-8" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
