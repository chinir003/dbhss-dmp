import { ArrowUpRight } from "lucide-react";

const programs = [
  { num: "01", title: "Lower School", grades: "Kindergarten – Grade 5", desc: "Where children fall in love with learning. Strong reading, math, and social foundations built through play, projects, and the kind of attention only small classes allow." },
  { num: "02", title: "Middle School", grades: "Grades 6 – 8", desc: "The years that matter most. We meet students through the awkward middle with structure, mentorship, and space to figure out who they're becoming." },
  { num: "03", title: "Upper School", grades: "Grades 9 – 12", desc: "Honors and 22 AP courses, real research, and a dedicated college counselor who works with your family from sophomore year onward." },
  { num: "04", title: "Arts Conservatory", grades: "All Grade Levels", desc: "Orchestra, choir, theatre, ceramics, photography, and film — taught by working artists in studios designed for serious creative work." },
  { num: "05", title: "STEM Institute", grades: "Grades 6 – 12", desc: "A maker space, two research labs, and partnerships with Yale faculty. Students publish, compete, and build things that matter." },
  { num: "06", title: "Global Studies", grades: "Grades 9 – 12", desc: "Mandarin, Spanish, French, and Latin, plus semester exchanges in Madrid, Kyoto, and Berlin. We raise students who feel at home in the world." },
];

export function Programs() {
  return (
    <section id="programs" className="py-28 lg:py-36 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
              Academics
            </span>
            <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl text-foreground mt-6 leading-[1.1]">
              A program built around your child.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md text-base">
            From kindergarten through graduation, our academic programs are
            designed to challenge every student at the right level — and to
            give them room to discover what they love.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden">
          {programs.map((p) => (
            <article
              key={p.num}
              className="group bg-background p-10 hover:bg-primary transition-all duration-500 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-12">
                <span className="font-display text-sm text-gold">{p.num}</span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary-foreground group-hover:rotate-45 transition-all duration-500" />
              </div>
              <h3 className="font-display text-2xl text-foreground group-hover:text-primary-foreground mb-2 transition-colors">
                {p.title}
              </h3>
              <p className="text-xs uppercase tracking-widest text-gold mb-4">
                {p.grades}
              </p>
              <p className="text-sm text-muted-foreground group-hover:text-primary-foreground/80 leading-relaxed transition-colors">
                {p.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
