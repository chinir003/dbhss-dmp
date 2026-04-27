import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Check } from "lucide-react";
import libraryImg from "@/assets/library.jpg";

export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [
      { title: "Academics · Ashford Hall K–12 Curriculum" },
      {
        name: "description",
        content:
          "Explore Ashford Hall's K–12 academic program: Lower, Middle, and Upper Schools, 22 AP courses, four world languages, signature STEM and Arts institutes, and a 12:1 student–teacher ratio.",
      },
      { property: "og:title", content: "Academics at Ashford Hall" },
      { property: "og:description", content: "A K–12 program designed around how children actually learn — small classes, devoted teachers, and real depth." },
      { property: "og:image", content: libraryImg },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: libraryImg },
    ],
  }),
  component: AcademicsPage,
});

const divisions = [
  {
    num: "01",
    title: "Lower School",
    grades: "Kindergarten – Grade 5",
    desc: "Where children fall in love with learning. Reading, writing, and number sense built on a foundation of play, project work, and real attention from teachers who specialize in young learners.",
    highlights: ["Average class size of 14", "Daily outdoor learning time", "Specialist teachers in art, music, Spanish, and PE from Kindergarten", "Reading specialist in every grade"],
  },
  {
    num: "02",
    title: "Middle School",
    grades: "Grades 6 – 8",
    desc: "The years that matter most. We meet students through the awkward middle with structure, mentorship, and the room to figure out who they are becoming.",
    highlights: ["Advisory program with 1:8 ratio", "Daily homework support and study skills", "Three world languages (Spanish, French, Mandarin)", "Annual eighth-grade capstone project"],
  },
  {
    num: "03",
    title: "Upper School",
    grades: "Grades 9 – 12",
    desc: "A demanding college-preparatory program with the flexibility for students to go deep into the subjects they love. Our college counselors begin working with each family in tenth grade.",
    highlights: ["22 Advanced Placement courses offered", "Senior independent research seminar", "1:55 student–college counselor ratio", "Average ACT composite of 31"],
  },
];

const subjects = [
  { name: "English & Literature", text: "Five-year sequence rooted in close reading, original writing, and weekly conferences with teachers." },
  { name: "Mathematics", text: "From Singapore Math in Lower School through Multivariable Calculus and Linear Algebra." },
  { name: "Sciences", text: "Lab-based biology, chemistry, and physics — plus electives in neuroscience, marine biology, and engineering." },
  { name: "History & Social Sciences", text: "World history, U.S. history, economics, and senior electives in constitutional law and global affairs." },
  { name: "World Languages", text: "Spanish, French, Mandarin, and Latin offered K–12, with study-abroad programs in Madrid, Kyoto, and Berlin." },
  { name: "The Arts", text: "Studio art, ceramics, photography, film, theatre, orchestra, jazz band, and four choral ensembles." },
];

function AcademicsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Academics"
        title="A program built around how children actually learn."
        subtitle="From kindergarten to graduation, Ashford students are taught by specialists who know them, in classes small enough for honest conversation."
        image={libraryImg}
      />

      {/* DIVISIONS */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">Three Divisions, One Community</span>
            <h2 className="font-display text-4xl lg:text-5xl text-foreground mt-6 leading-[1.1]">
              Each division is its own school — but they share one campus, one faculty, and one promise.
            </h2>
          </div>

          <div className="space-y-px bg-border rounded-xl overflow-hidden">
            {divisions.map((d) => (
              <article key={d.num} className="bg-background p-10 lg:p-14">
                <div className="grid lg:grid-cols-12 gap-10">
                  <div className="lg:col-span-4">
                    <div className="font-display text-sm text-gold mb-3">{d.num}</div>
                    <h3 className="font-display text-3xl lg:text-4xl text-foreground leading-tight">{d.title}</h3>
                    <p className="text-xs uppercase tracking-widest text-primary mt-3">{d.grades}</p>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-muted-foreground text-lg leading-relaxed">{d.desc}</p>
                  </div>
                  <div className="lg:col-span-3">
                    <ul className="space-y-3">
                      {d.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-sm text-foreground">
                          <Check className="h-4 w-4 text-gold flex-shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="py-24 lg:py-32 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">The Curriculum</span>
            <h2 className="font-display text-4xl lg:text-5xl text-foreground mt-6 leading-[1.1]">
              Six departments. One coherent education.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((s) => (
              <div key={s.name} className="group p-8 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors" style={{ boxShadow: "var(--shadow-card)" }}>
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display text-xl text-foreground">{s.name}</h3>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:rotate-45 transition-all" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLEGE OUTCOMES */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">College Counseling</span>
              <h2 className="font-display text-4xl lg:text-5xl text-foreground mt-6 leading-[1.1]">
                Where Ashford students are studying now.
              </h2>
              <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
                Our four full-time counselors begin working with each student
                in tenth grade. We don't push rankings — we help each family
                find the schools where their student will genuinely thrive.
              </p>
              <p className="text-muted-foreground text-lg mt-4 leading-relaxed">
                In the past five years, our graduates have matriculated at
                more than 140 colleges and universities across the U.S. and
                abroad — from large research universities to small liberal
                arts colleges to specialized conservatories.
              </p>
              <Button variant="default" className="mt-8" asChild>
                <Link to="/admissions">Request the College Profile</Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                "Yale", "Harvard", "Princeton", "Columbia",
                "MIT", "Stanford", "Brown", "Penn",
                "Williams", "Amherst", "Bowdoin", "Tufts",
                "NYU", "Northwestern", "Duke", "Vanderbilt",
                "Cornell", "Dartmouth", "Carnegie Mellon", "Georgetown",
                "Oxford", "Cambridge", "McGill", "Edinburgh",
              ].map((c) => (
                <div key={c} className="px-5 py-4 bg-secondary/60 rounded-lg text-sm font-medium text-foreground border border-border">
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
