import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import libraryImg from "@/assets/library.jpg";
import scienceImg from "@/assets/science-lab.jpg";
import athleticsImg from "@/assets/athletics.jpg";
import artsImg from "@/assets/arts.jpg";
import campusImg from "@/assets/campus-aerial.jpg";

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Campus & Facilities · Ashford Hall" },
      {
        name: "description",
        content:
          "Tour Ashford Hall's 60-acre New Haven campus: the Wadsworth Library, Sutton Innovation Center, performing arts complex, athletic fields, dining hall, and Lower School village.",
      },
      { property: "og:title", content: "Campus & Facilities at Ashford Hall" },
      { property: "og:description", content: "60 acres in the heart of New Haven, designed for how children actually learn, play, and grow." },
      { property: "og:image", content: campusImg },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: campusImg },
    ],
  }),
  component: FacilitiesPage,
});

const facilities = [
  {
    img: libraryImg,
    name: "Wadsworth Library",
    built: "1958 · Renovated 2019",
    text: "Our Gothic Revival library houses 62,000 volumes, six study rooms, two seminar spaces, and an archive of student writing dating to 1894. The reading room — with its arched windows and brass lamps — is the quietest place on campus.",
  },
  {
    img: scienceImg,
    name: "Sutton Innovation Center",
    built: "Opened 2025",
    text: "A new 22,000 sq. ft. complex with three teaching labs, a 1,200 sq. ft. maker space, a robotics arena, and a rooftop greenhouse. Designed in partnership with Yale's School of Engineering.",
  },
  {
    img: artsImg,
    name: "Bennett Performing Arts Center",
    built: "1998",
    text: "A 480-seat proscenium theater, two black-box rehearsal spaces, music practice rooms, and a recording studio used by our jazz band, four choirs, and student-run film program.",
  },
  {
    img: athleticsImg,
    name: "Athletic Fields & Field House",
    built: "Field House renovated 2022",
    text: "Three turf fields, a six-lane track, eight tennis courts, a competition pool, and a 900-seat field house. Our boathouse on the Housatonic is a fifteen-minute drive from campus.",
  },
];

const more = [
  { name: "Lower School Village", text: "A self-contained quad of four buildings designed to feel like a small school within the school for our youngest students." },
  { name: "Dining Hall", text: "Three meals a day from scratch, with produce from our own greenhouse and a partnership with three Connecticut farms." },
  { name: "Chapel & Quiet Room", text: "A nondenominational space for assemblies, music recitals, and quiet reflection — open to all students throughout the day." },
  { name: "Health & Counseling Center", text: "Two full-time nurses and three on-staff counselors available to every student, every day." },
  { name: "60 Acres of Grounds", text: "Old oak quad, pond, vegetable gardens, woodland trails, and an outdoor classroom built by the Class of 2017." },
  { name: "Sustainable Campus", text: "Solar arrays on three buildings, geothermal heating in the Lower School, and a zero-waste dining program since 2021." },
];

function FacilitiesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Campus & Facilities"
        title="60 acres designed for how children actually learn."
        subtitle="Our New Haven campus is a place where 130 years of architecture meets the spaces today's students need — labs, theaters, fields, and quiet rooms to think."
        image={campusImg}
      />

      {/* FEATURED FACILITIES */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-24">
          {facilities.map((f, i) => (
            <div
              key={f.name}
              className={`grid lg:grid-cols-12 gap-10 lg:gap-16 items-center ${i % 2 === 1 ? "lg:[&>:first-child]:order-2" : ""}`}
            >
              <div className="lg:col-span-7">
                <img
                  src={f.img}
                  alt={f.name}
                  loading="lazy"
                  className="rounded-xl w-full aspect-[4/3] object-cover"
                  style={{ boxShadow: "var(--shadow-elegant)" }}
                />
              </div>
              <div className="lg:col-span-5">
                <div className="text-xs uppercase tracking-[0.3em] text-gold font-medium">{f.built}</div>
                <h2 className="font-display text-3xl lg:text-4xl xl:text-5xl text-foreground mt-4 leading-[1.1]">
                  {f.name}
                </h2>
                <div className="h-px w-16 bg-gold my-6" />
                <p className="text-muted-foreground text-lg leading-relaxed">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AND MORE */}
      <section className="py-24 lg:py-32 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">And More</span>
            <h2 className="font-display text-4xl lg:text-5xl text-foreground mt-6 leading-[1.1]">
              The places students live their day.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {more.map((m) => (
              <div key={m.name} className="p-8 bg-card border border-border rounded-xl" style={{ boxShadow: "var(--shadow-card)" }}>
                <h3 className="font-display text-xl text-foreground mb-3">{m.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
