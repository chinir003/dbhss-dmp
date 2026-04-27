import { BookOpen, Users, Award, Sparkles } from "lucide-react";

const pillars = [
  { icon: BookOpen, title: "Academics That Stretch, Not Stress", desc: "A challenging curriculum balanced with the support every child needs to truly thrive — not just perform." },
  { icon: Users, title: "Every Child, Truly Known", desc: "With an average class of 14, our teachers know your child's strengths, struggles, and what makes them light up." },
  { icon: Award, title: "Character That Carries Them", desc: "Honesty, empathy, and quiet confidence are taught in our hallways as deliberately as math and literature." },
  { icon: Sparkles, title: "Room to Discover Who They Are", desc: "From orchestra to robotics to rowing, students try, fail, grow, and find the passions that shape their lives." },
];

export function About() {
  return (
    <section id="about" className="py-28 lg:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
              Our School
            </span>
            <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl text-foreground mt-6 leading-[1.1]">
              The kind of school you <em className="text-primary">hoped existed.</em>
            </h2>
            <div className="h-px w-20 bg-gold my-8" />
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              For more than 130 years, families have trusted Ashford Hall to
              educate the whole child — not just the test-taker. We believe
              great schools are built on relationships: between teachers and
              students, between classmates, and between school and home.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our 60-acre campus in New Haven is a place where children are
              encouraged to ask hard questions, take creative risks, and grow
              into thoughtful, grounded young adults ready for whatever comes
              next.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="group p-8 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-500"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="h-12 w-12 rounded-lg bg-secondary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl text-foreground mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
