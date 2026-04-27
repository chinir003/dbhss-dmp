import f1 from "@/assets/faculty-1.jpg";
import f2 from "@/assets/faculty-2.jpg";
import f3 from "@/assets/faculty-3.jpg";
import f4 from "@/assets/faculty-4.jpg";

const faculty = [
  { img: f1, name: "Dr. Eleanor Whitfield", role: "Head of School", credential: "Ph.D. Education, Oxford · 22 years at Ashford" },
  { img: f2, name: "Mr. Daniel Hayes", role: "Director of Sciences", credential: "M.S. Physics, MIT · Former NASA researcher" },
  { img: f3, name: "Ms. Clara Bennett", role: "Chair of English", credential: "M.A. Literature, Cambridge · Published author" },
  { img: f4, name: "Mr. Jonathan Reid", role: "Director of Mathematics", credential: "M.Sc. Mathematics, Stanford · National Merit advisor" },
];

export function Faculty() {
  return (
    <section id="faculty" className="py-28 lg:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
            Our Teachers
          </span>
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl text-foreground mt-6 leading-[1.1]">
            The teachers your child will remember forever.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mt-6">
            Eighty-four percent of our faculty hold advanced degrees, and the
            average teacher has been at Ashford for over a decade. They stay
            because they love it here — and your child will feel that every
            day.
          </p>
          <div className="h-px w-20 bg-gold mx-auto mt-8" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {faculty.map((f) => (
            <figure key={f.name} className="group">
              <div className="relative overflow-hidden rounded-lg aspect-[3/4] mb-5 bg-muted">
                <img
                  src={f.img}
                  alt={f.name}
                  loading="lazy"
                  width={768}
                  height={896}
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <figcaption>
                <h3 className="font-display text-xl text-foreground">{f.name}</h3>
                <p className="text-sm text-primary mt-1">{f.role}</p>
                <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                  {f.credential}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
