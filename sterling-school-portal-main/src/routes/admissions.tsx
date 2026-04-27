import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Calendar, FileText, MessageCircle, Users, Check } from "lucide-react";
import campusImg from "@/assets/campus-aerial.jpg";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "Admissions · Apply to Ashford Hall" },
      {
        name: "description",
        content:
          "Begin your application to Ashford Hall, an independent K–12 day school in New Haven, CT. Tuition, financial aid, key dates, and a step-by-step admissions process designed for families.",
      },
      { property: "og:title", content: "Admissions at Ashford Hall" },
      { property: "og:description", content: "A clear, family-friendly admissions process with generous financial aid and rolling tours year-round." },
      { property: "og:image", content: campusImg },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: campusImg },
    ],
  }),
  component: AdmissionsPage,
});

const steps = [
  { icon: MessageCircle, title: "Inquire", text: "Tell us a little about your family. We'll send you a viewbook and connect you with an admissions officer who specializes in your child's age group." },
  { icon: Calendar, title: "Visit", text: "Come for a private tour, an open house, or a student-led visit. Most families visit two or three times before applying — and that's exactly right." },
  { icon: FileText, title: "Apply", text: "Submit your application by January 15. Our team will guide you through transcripts, recommendations, and the student writing sample." },
  { icon: Users, title: "Interview", text: "Every applicant meets with us — children as a playful conversation, older students as a real exchange. We want to know who they are." },
];

const dates = [
  { date: "Sept 15", event: "Application opens for the following school year" },
  { date: "Oct – Dec", event: "Open Houses · weekly private tours" },
  { date: "Jan 15", event: "Application deadline (rolling thereafter)" },
  { date: "Feb 1", event: "Financial aid forms due" },
  { date: "Mar 10", event: "Decision letters released" },
  { date: "Apr 10", event: "Enrollment contracts due" },
];

const tuition = [
  { level: "Lower School", grades: "K – Grade 5", price: "$38,400" },
  { level: "Middle School", grades: "Grades 6 – 8", price: "$44,200" },
  { level: "Upper School", grades: "Grades 9 – 12", price: "$48,900" },
];

function AdmissionsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Admissions"
        title="We'd love to meet your family."
        subtitle="Choosing a school is one of the most personal decisions you'll ever make. Our job is to give you the information, time, and honest conversation you need to make it well."
        image={campusImg}
      />

      {/* PROCESS */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">The Process</span>
            <h2 className="font-display text-4xl lg:text-5xl text-foreground mt-6 leading-[1.1]">
              Four steps. No surprises.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="p-8 rounded-xl bg-card border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
                <div className="font-display text-sm text-gold mb-4">0{i + 1}</div>
                <div className="h-12 w-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center mb-5">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl text-foreground mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DATES & TUITION */}
      <section className="py-24 lg:py-32 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">Key Dates · 2025–26</span>
            <h2 className="font-display text-3xl lg:text-4xl text-foreground mt-6 leading-[1.15]">
              When things happen.
            </h2>
            <ul className="mt-10 space-y-4">
              {dates.map((d) => (
                <li key={d.event} className="flex gap-6 py-4 border-t border-border">
                  <div className="font-display text-primary w-24 flex-shrink-0">{d.date}</div>
                  <div className="text-foreground">{d.event}</div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">Tuition · 2025–26</span>
            <h2 className="font-display text-3xl lg:text-4xl text-foreground mt-6 leading-[1.15]">
              What it costs — and how we help.
            </h2>
            <div className="mt-10 space-y-3">
              {tuition.map((t) => (
                <div key={t.level} className="flex items-center justify-between p-5 bg-card border border-border rounded-lg">
                  <div>
                    <div className="font-display text-lg text-foreground">{t.level}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{t.grades}</div>
                  </div>
                  <div className="font-display text-2xl text-primary">{t.price}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-6 bg-primary text-primary-foreground rounded-xl">
              <div className="font-display text-xl">Financial Aid</div>
              <p className="text-sm text-primary-foreground/85 mt-3 leading-relaxed">
                We awarded <span className="text-gold font-semibold">$8.4 million</span> in
                need-based aid last year to <span className="text-gold font-semibold">28%</span> of
                our families. Average grants cover 60–95% of tuition. We are
                committed to making Ashford accessible.
              </p>
              <Button variant="hero" size="sm" className="mt-5" asChild>
                <Link to="/contact">Speak with our aid office</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE LOOK FOR */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">What We Look For</span>
            <h2 className="font-display text-3xl lg:text-4xl text-foreground mt-6 leading-[1.15]">
              The honest version.
            </h2>
          </div>
          <ul className="space-y-5 text-lg text-foreground">
            {[
              "Children who are curious — about a subject, an instrument, a sport, a question.",
              "Families who see school as a partnership, not a service.",
              "Students who are kind to one another, especially when no adult is watching.",
              "A willingness to be challenged, and the resilience to grow from it.",
            ].map((x) => (
              <li key={x} className="flex gap-4 items-start">
                <Check className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                <span className="leading-relaxed">{x}</span>
              </li>
            ))}
          </ul>
          <div className="text-center mt-12">
            <Button variant="default" size="lg" asChild>
              <Link to="/contact">Start the Conversation</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
