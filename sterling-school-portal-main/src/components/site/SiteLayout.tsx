import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Toaster } from "@/components/ui/sonner";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
      <Toaster richColors position="top-center" />
    </main>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
}) {
  return (
    <section className="relative pt-40 pb-24 lg:pt-52 lg:pb-32 overflow-hidden">
      <img
        src={image}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/40 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
            {eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-background mt-5 leading-[1.05]">
            {title}
          </h1>
          <p className="text-lg lg:text-xl text-background/85 mt-6 leading-relaxed font-light max-w-2xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
