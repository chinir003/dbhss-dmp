import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-campus.jpg";

export function Hero() {
  return (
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
            family. We're a private K–12 school where curiosity, kindness, and
            confidence grow together.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="lg" asChild>
              <a href="#contact">
                Schedule a Visit <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outlineLight" size="lg" asChild>
              <a href="#about">Why Ashford Hall</a>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-10 left-6 lg:left-10 right-6 lg:right-10 hidden md:flex items-end justify-between text-background/80">
          <div className="grid grid-cols-3 gap-10 max-w-2xl">
            <Stat value="132" label="Years Educating Families" />
            <Stat value="12:1" label="Students per Teacher" />
            <Stat value="98%" label="Graduates to Top Universities" />
          </div>
        </div>
      </div>
    </section>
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
