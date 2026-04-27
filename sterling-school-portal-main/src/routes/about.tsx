import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Quote } from "lucide-react";
import campusImg from "@/assets/campus-aerial.jpg";
import principalImg from "@/assets/principal.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ashford Hall · Our History, Mission & Leadership" },
      {
        name: "description",
        content:
          "Founded in 1892, Ashford Hall is an independent K–12 day school in New Haven, CT. Read our mission, history, values, and a personal message from Head of School Dr. Eleanor Whitfield.",
      },
      { property: "og:title", content: "About Ashford Hall" },
      { property: "og:description", content: "Our history, mission, and the people who lead Ashford Hall." },
      { property: "og:image", content: campusImg },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: campusImg },
    ],
  }),
  component: AboutPage,
});

const milestones = [
  { year: "1892", title: "Founded", text: "Ashford Hall opens its doors with 28 students in a single brick building gifted by the Sutton family." },
  { year: "1924", title: "First graduating class of girls", text: "We become one of the earliest coeducational independent schools in New England." },
  { year: "1958", title: "Wadsworth Library dedicated", text: "Our Gothic Revival library, still the heart of campus, is built with vaulted ceilings and 40,000 volumes." },
  { year: "1992", title: "Centennial campaign", text: "Alumni and families raise $22M to expand the Lower School and establish the Bennett Faculty Endowment." },
  { year: "2018", title: "Global Studies Institute launched", text: "Semester programs in Madrid, Berlin, and Kyoto open to all Upper School students." },
  { year: "2025", title: "Sutton Innovation Center opens", text: "A new 22,000 sq. ft. hub for engineering, robotics, and design completes our STEM complex." },
];

const values = [
  { title: "Veritas", subtitle: "Truth", text: "We teach our students to think carefully, argue honestly, and follow evidence — even when it's inconvenient." },
  { title: "Virtus", subtitle: "Character", text: "Kindness is not a soft skill at Ashford. It is the foundation of how we treat one another, every day." },
  { title: "Vita", subtitle: "Life", text: "An education should prepare a child for a full, meaningful life — not only the next test or college list." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Ashford Hall"
        title="A school built on relationships, rooted in tradition."
        subtitle="For more than 130 years, Ashford Hall has educated young people of curiosity, character, and conscience — one student, one family, at a time."
        image={campusImg}
      />

      {/* MISSION */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">Our Mission</span>
          <p className="font-display text-2xl lg:text-3xl text-foreground mt-6 leading-snug">
            Ashford Hall prepares students to lead lives of meaning and
            consequence — through rigorous academics, principled citizenship,
            and a deep understanding of themselves and the world.
          </p>
        </div>
      </section>

      {/* PRINCIPAL'S MESSAGE */}
      <section className="py-24 lg:py-32 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="relative">
                <img
                  src={principalImg}
                  alt="Dr. Eleanor Whitfield, Head of School"
                  width={1024}
                  height={1280}
                  loading="lazy"
                  className="rounded-xl w-full aspect-[4/5] object-cover"
                  style={{ boxShadow: "var(--shadow-elegant)" }}
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl max-w-[220px] hidden md:block" style={{ boxShadow: "var(--shadow-elegant)" }}>
                  <div className="font-display italic text-lg leading-snug">"Every child has a story worth knowing."</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">A Letter from the Head of School</span>
              <h2 className="font-display text-3xl lg:text-4xl xl:text-5xl text-foreground mt-5 leading-[1.15]">
                Dear families,
              </h2>
              <Quote className="h-7 w-7 text-gold mt-8" />
              <div className="mt-4 space-y-5 text-muted-foreground text-base lg:text-lg leading-relaxed">
                <p>
                  When I joined Ashford twenty-two years ago as a young
                  literature teacher, I was drawn here by something I felt the
                  moment I walked through the gates: this is a school where
                  children are taken seriously — their ideas, their questions,
                  their growing pains, their joys.
                </p>
                <p>
                  Two decades later, that has not changed. Our teachers know
                  every student by name. Our parents trust us with their
                  honest worries. Our graduates write to us from college, from
                  first jobs, from young families of their own, telling us the
                  same thing: that something they learned here — often as
                  much in a hallway conversation as in a classroom — has
                  stayed with them.
                </p>
                <p>
                  We are not the right school for every family, and we are
                  honest about that. But if you are looking for a place where
                  your child will be challenged with kindness, surrounded by
                  adults who genuinely care, and given the room to become the
                  person they are meant to be — I would love to meet you.
                </p>
              </div>
              <div className="mt-10 pt-8 border-t border-border">
                <div className="font-display italic text-3xl text-foreground">Eleanor Whitfield</div>
                <div className="text-sm text-muted-foreground mt-2">Dr. Eleanor Whitfield · Head of School since 2014</div>
              </div>
              <Button variant="default" className="mt-8" asChild>
                <Link to="/admissions">Begin a Conversation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">Our Values</span>
            <h2 className="font-display text-4xl lg:text-5xl text-foreground mt-6 leading-[1.1]">
              Veritas. Virtus. Vita.
            </h2>
            <p className="text-muted-foreground mt-6 leading-relaxed">
              The three Latin words on our crest have guided this school for
              over a century — and they are more than words to us.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.title} className="p-10 rounded-xl bg-card border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
                <div className="font-display text-5xl text-primary">{v.title}</div>
                <div className="text-xs uppercase tracking-widest text-gold mt-2 mb-5">{v.subtitle}</div>
                <p className="text-muted-foreground leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HISTORY */}
      <section className="py-24 lg:py-32 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">Our History</span>
            <h2 className="font-display text-4xl lg:text-5xl text-foreground mt-6 leading-[1.1]">
              132 years of educating families.
            </h2>
          </div>
          <div className="space-y-2">
            {milestones.map((m, i) => (
              <div
                key={m.year}
                className="grid md:grid-cols-12 gap-6 py-8 border-t border-border"
              >
                <div className="md:col-span-2">
                  <div className="font-display text-3xl text-gold">{m.year}</div>
                </div>
                <div className="md:col-span-3">
                  <div className="font-display text-xl text-foreground">{m.title}</div>
                </div>
                <div className="md:col-span-7">
                  <p className="text-muted-foreground leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
