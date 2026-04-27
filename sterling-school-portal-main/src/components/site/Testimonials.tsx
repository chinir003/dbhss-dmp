import { Quote } from "lucide-react";

const quotes = [
  {
    text: "We were nervous about switching schools in fifth grade. Within a month, our son was happier than he'd been in years — and his teacher knew him better than anyone outside our family. That said everything.",
    name: "The Patel Family",
    role: "Parents · Grades 5 and 8",
  },
  {
    text: "What I value most is how honest the teachers are with us. They tell us what our daughter is great at, where she's struggling, and exactly how we can help. It feels like a true partnership.",
    name: "Jennifer Alvarez",
    role: "Parent · Lower School",
  },
  {
    text: "I came to Ashford in seventh grade. The teachers pushed me harder than I thought I could go and somehow made it feel safe to try. I'm at Yale now, but I still email Mr. Hayes every semester.",
    name: "Sophia Chen",
    role: "Class of 2023 · Yale University",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-28 lg:py-36 relative overflow-hidden"
      style={{ background: "var(--gradient-primary)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
            From Our Families
          </span>
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl text-primary-foreground mt-6 leading-[1.1] max-w-3xl mx-auto">
            Don't take our word for it.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {quotes.map((q, i) => (
            <blockquote
              key={i}
              className="bg-background/10 backdrop-blur-sm border border-background/15 rounded-xl p-8 lg:p-10 flex flex-col"
            >
              <Quote className="h-8 w-8 text-gold mb-6" />
              <p className="text-primary-foreground/95 text-lg font-light leading-relaxed font-display italic flex-1">
                "{q.text}"
              </p>
              <footer className="mt-8 pt-6 border-t border-background/15">
                <div className="text-primary-foreground font-medium">{q.name}</div>
                <div className="text-primary-foreground/70 text-sm mt-1">{q.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
