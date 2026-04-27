import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Newspaper, Trophy, Quote } from "lucide-react";
import heroImg from "@/assets/hero-campus.jpg";
import { SiteLayout } from "@/components/site/SiteLayout";
import { About } from "@/components/site/About";
import { Faculty } from "@/components/site/Faculty";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Ashford Hall · Independent K–12 School in New Haven, CT" },
      {
        name: "description",
        content:
          "Ashford Hall is a private K–12 day school in New Haven, Connecticut, founded in 1892. Rigorous academics, devoted teachers, and a community where every child is known. Schedule a visit today.",
      },
      { property: "og:title", content: "Ashford Hall · Independent K–12 School in New Haven, CT" },
      {
        property: "og:description",
        content:
          "A private K–12 day school where children are known, challenged, and loved. Founded 1892. Schedule a visit.",
      },
      { property: "og:image", content: heroImg },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImg },
    ],
  }),
});

const achievements = [
  { stat: "98%", label: "Attend top-100 universities" },
  { stat: "$8.4M", label: "Merit & need-based aid awarded annually" },
  { stat: "47", label: "AP scholars in the Class of 2024" },
  { stat: "12:1", label: "Student–teacher ratio" },
];

const news = [
  {
    tag: "Achievement",
    date: "March 2025",
    title: "Two Ashford seniors named U.S. Presidential Scholars",
    excerpt:
      "Ava Mitchell '25 and Daniel Park '25 are among 161 students nationwide selected for the country's most prestigious recognition for graduating high schoolers.",
  },
  {
    tag: "Athletics",
    date: "February 2025",
    title: "Varsity rowing wins fourth consecutive NEPSAC championship",
    excerpt:
      "The girls' eight took gold on the Housatonic, completing an undefeated season and sending three athletes to Division I programs in the fall.",
  },
  {
    tag: "Campus",
    date: "January 2025",
    title: "Ribbon cutting on the new Sutton Innovation Center",
    excerpt:
      "A 22,000-square-foot space for engineering, robotics, and design opens its doors — funded by a record-breaking $14M capital campaign.",
  },
];

function Index() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        <img
          src={heroImg}
          alt="Ashford Hall campus at golden hour"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-background/30 bg-background/10 backdrop-blur-sm mb-8 animate-fade-in">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="text-xs uppercase tracking-[0.25em] text-background/90 font-medium">
                Welcoming families since 1892
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-medium text-background leading-[1.05] mb-8">
              A school your child
              <span className="block italic text-gold">will love coming to.</span>
            </h1>

            <p className="text-lg lg:text-xl text-background/85 max-w-xl leading-relaxed mb-10 font-light">
              At Ashford Hall, every child is known by name, challenged by
              teachers who care, and supported by a community that feels like
              family. We're a private K–12 school in New Haven where curiosity,
              kindness, and confidence grow together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/admissions">
                  Schedule a Visit <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outlineLight" size="lg" asChild>
                <Link to="/about">Why Ashford Hall</Link>
              </Button>
            </div>
          </div>

          <div className="hidden md:block mt-20 pt-10 border-t border-background/20 max-w-2xl">
            <div className="grid grid-cols-3 gap-10">
              <Stat value="132" label="Years Educating Families" />
              <Stat value="12:1" label="Students per Teacher" />
              <Stat value="98%" label="Graduates to Top Universities" />
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENT STRIP */}
      <section className="bg-primary text-primary-foreground py-14 border-b border-background/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {achievements.map((a) => (
            <div key={a.label}>
              <div className="font-display text-3xl lg:text-4xl text-gold">{a.stat}</div>
              <div className="text-xs uppercase tracking-widest text-primary-foreground/70 mt-2">
                {a.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <About />

      {/* PRINCIPAL TEASER QUOTE */}
      <section className="py-24 lg:py-32 bg-secondary/40">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <Quote className="h-10 w-10 text-gold mx-auto mb-8" />
          <p className="font-display italic text-2xl lg:text-3xl text-foreground leading-snug">
            "Choosing a school is one of the most personal decisions a family
            ever makes. Our promise is simple: your child will be seen, your
            family will be heard, and we will work alongside you every day."
          </p>
          <div className="mt-10">
            <div className="font-display text-lg text-foreground">Dr. Eleanor Whitfield</div>
            <div className="text-sm text-muted-foreground mt-1">Head of School · Ph.D., Oxford</div>
            <Button variant="link" asChild className="mt-3 text-primary">
              <Link to="/about">Read the full message →</Link>
            </Button>
          </div>
        </div>
      </section>

      <Faculty />

      {/* NEWS & ACHIEVEMENTS */}
      <section className="py-28 lg:py-36 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
                Latest at Ashford
              </span>
              <h2 className="font-display text-4xl lg:text-5xl text-foreground mt-6 leading-[1.1]">
                News, achievements, and stories from our community.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {news.map((n) => (
              <article
                key={n.title}
                className="group flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-all duration-500"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="p-8 flex flex-col h-full">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground mb-5">
                    <span className="text-gold font-semibold">{n.tag}</span>
                    <span className="h-px w-6 bg-border" />
                    <span>{n.date}</span>
                  </div>
                  <h3 className="font-display text-xl text-foreground leading-snug mb-3 group-hover:text-primary transition-colors">
                    {n.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {n.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mt-16">
            <QuickLink icon={Calendar} title="Upcoming Open House" sub="Saturday, May 3 · 10am" to="/admissions" />
            <QuickLink icon={Newspaper} title="Read the Spring Bulletin" sub="60-page family magazine" to="/student-life" />
            <QuickLink icon={Trophy} title="Athletics & Arts" sub="32 teams, 18 ensembles" to="/student-life" />
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section
        className="py-24 lg:py-32 relative overflow-hidden"
        style={{ background: "var(--gradient-primary)" }}
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center text-primary-foreground">
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl leading-[1.1]">
            Come see what makes Ashford different.
          </h2>
          <p className="text-lg text-primary-foreground/85 mt-6 max-w-xl mx-auto leading-relaxed">
            The best way to know if Ashford is right for your family is to walk
            our halls. We host private tours weekly and three open houses each
            year.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <Button variant="hero" size="lg" asChild>
              <Link to="/admissions">Begin Your Application</Link>
            </Button>
            <Button variant="outlineLight" size="lg" asChild>
              <Link to="/contact">Schedule a Visit</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl lg:text-4xl text-background mb-1">
        {value}
      </div>
      <div className="text-xs uppercase tracking-widest text-background/70">
        {label}
      </div>
    </div>
  );
}

function QuickLink({
  icon: Icon,
  title,
  sub,
  to,
}: {
  icon: React.ElementType;
  title: string;
  sub: string;
  to: string;
}) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-4 p-5 rounded-xl border border-border bg-secondary/30 hover:bg-secondary hover:border-primary/30 transition-all"
    >
      <div className="h-11 w-11 rounded-lg bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="font-medium text-foreground group-hover:text-primary transition-colors">{title}</div>
        <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>
      </div>
    </Link>
  );
}
