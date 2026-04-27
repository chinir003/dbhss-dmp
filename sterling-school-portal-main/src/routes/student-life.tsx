import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Trophy, Music, Globe, HeartHandshake, Beaker, Palette } from "lucide-react";
import { Testimonials } from "@/components/site/Testimonials";
import athleticsImg from "@/assets/athletics.jpg";
import artsImg from "@/assets/arts.jpg";

export const Route = createFileRoute("/student-life")({
  head: () => ({
    meta: [
      { title: "Student Life & Achievements · Ashford Hall" },
      {
        name: "description",
        content:
          "Inside life at Ashford Hall: 32 athletic teams, 18 performing arts ensembles, 60+ student clubs, service learning, and recent achievements from our students and alumni.",
      },
      { property: "og:title", content: "Student Life at Ashford Hall" },
      { property: "og:description", content: "Athletics, arts, clubs, service, and achievements — the daily texture of life at Ashford." },
      { property: "og:image", content: artsImg },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: artsImg },
    ],
  }),
  component: StudentLifePage,
});

const pillars = [
  { icon: Trophy, title: "Athletics", stat: "32 teams", text: "From varsity rowing on the Housatonic to no-cut middle school soccer, every Ashford student is encouraged to play. We compete in the Founders League and NEPSAC." },
  { icon: Music, title: "Performing Arts", stat: "18 ensembles", text: "Three orchestras, four choirs, two jazz bands, and a fall musical that fills the Bennett Theater. No audition required to join your first ensemble." },
  { icon: Palette, title: "Visual Arts", stat: "12 studios", text: "Painting, ceramics, photography, printmaking, sculpture, and film. Our seniors mount a graduating thesis exhibition each spring in the Graham Gallery." },
  { icon: Beaker, title: "Clubs & Activities", stat: "60+ clubs", text: "Robotics, Model UN, Mock Trial, Math Olympiad, Debate, Yearbook, Investment Club, Beekeeping Club, and a student-run literary magazine in its 84th year." },
  { icon: HeartHandshake, title: "Service Learning", stat: "12,000 hrs", text: "Every Ashford student commits to community service. Last year our students contributed over 12,000 hours to 40 New Haven nonprofits." },
  { icon: Globe, title: "Global Programs", stat: "5 countries", text: "Semester exchanges in Madrid, Berlin, Kyoto, Cape Town, and Quito — fully integrated into our Upper School curriculum." },
];

const achievements = [
  {
    year: "2025",
    items: [
      "Two seniors named U.S. Presidential Scholars (one of 161 nationwide)",
      "Robotics team qualified for the FIRST World Championship in Houston",
      "Ashford Players' production of The Crucible took Best Ensemble at the CT Drama Festival",
      "47 students named AP Scholars; 12 National Merit Finalists",
    ],
  },
  {
    year: "2024",
    items: [
      "Girls' varsity rowing won fourth consecutive NEPSAC championship",
      "Three seniors published research in peer-reviewed journals",
      "Boys' varsity squash undefeated New England champions",
      "Model UN delegation took Best Large Delegation at Harvard MUN",
    ],
  },
  {
    year: "2023",
    items: [
      "Sophia Chen '23 awarded Yale's Bass Scholarship",
      "Jazz Ensemble performed at Lincoln Center's Essentially Ellington festival",
      "Math Olympiad team placed 6th nationally",
      "Senior film project selected for the New Haven Documentary Film Festival",
    ],
  },
];

function StudentLifePage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Student Life"
        title="The hours between classes are where Ashford really happens."
        subtitle="Athletics, arts, clubs, leadership, service — every student finds their people, and most find something they didn't know they loved."
        image={artsImg}
      />

      {/* PILLARS */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">Beyond the Classroom</span>
            <h2 className="font-display text-4xl lg:text-5xl text-foreground mt-6 leading-[1.1]">
              Six ways to grow, lead, and belong.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p) => (
              <div key={p.title} className="p-10 rounded-xl bg-card border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
                <div className="h-12 w-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center mb-5">
                  <p.icon className="h-5 w-5" />
                </div>
                <div className="flex items-baseline gap-3 mb-3">
                  <h3 className="font-display text-2xl text-foreground">{p.title}</h3>
                  <span className="text-xs uppercase tracking-widest text-gold">{p.stat}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ATHLETICS BANNER */}
      <section className="relative py-32 lg:py-44 overflow-hidden">
        <img src={athleticsImg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-primary/75" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center text-primary-foreground">
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">Athletics at Ashford</span>
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl mt-6 leading-[1.1]">
            "Every child plays. Every child belongs to a team."
          </h2>
          <p className="text-primary-foreground/85 text-lg mt-8 leading-relaxed max-w-2xl mx-auto">
            We field 32 teams across three seasons, and our middle school
            program is no-cut. Whether your child becomes a recruited athlete
            or simply learns to love being part of something — we have a place
            for them.
          </p>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="py-24 lg:py-32 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">Recent Achievements</span>
            <h2 className="font-display text-4xl lg:text-5xl text-foreground mt-6 leading-[1.1]">
              A few moments we are proud of.
            </h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {achievements.map((a) => (
              <div key={a.year} className="p-10 bg-card border border-border rounded-xl" style={{ boxShadow: "var(--shadow-card)" }}>
                <div className="font-display text-5xl text-gold mb-6">{a.year}</div>
                <ul className="space-y-4">
                  {a.items.map((it) => (
                    <li key={it} className="text-sm text-muted-foreground leading-relaxed pb-4 border-b border-border last:border-0 last:pb-0">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
    </SiteLayout>
  );
}
