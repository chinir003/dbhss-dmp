import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { toast } from "sonner";

export function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Thank you — we'll be in touch within two business days.");
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-medium">
              Reach Us
            </span>
            <h2 className="font-display text-3xl lg:text-4xl xl:text-5xl text-foreground mt-6 leading-[1.1]">
              Walk our halls. Sit in on a class.
            </h2>
            <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
              Tours run weekly during the school year, and our admissions team
              will personally guide you through every step — no pressure, no
              pitch. We'd love to meet you.
            </p>

            <div className="mt-10 space-y-5">
              <Info icon={MapPin} title="Campus" text="120 Ashford Lane, New Haven, CT 06511" />
              <Info icon={Phone} title="Admissions" text="+1 (203) 555-0142" />
              <Info icon={Mail} title="Email" text="admissions@ashfordhall.edu" />
              <Info icon={Clock} title="Office Hours" text="Mon–Fri · 8:00 AM – 5:00 PM" />
            </div>

            <div className="mt-10 rounded-xl overflow-hidden border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
              <iframe
                title="Ashford Hall location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-72.95%2C41.30%2C-72.88%2C41.34&layer=mapnik"
                className="w-full h-64 border-0"
                loading="lazy"
              />
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="bg-card border border-border rounded-2xl p-8 lg:p-10"
            style={{ boxShadow: "var(--shadow-elegant)" }}
          >
            <h3 className="font-display text-2xl text-foreground mb-1">Request information</h3>
            <p className="text-sm text-muted-foreground mb-8">
              We'll respond personally within two business days.
            </p>

            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <Field label="First name" name="first" />
              <Field label="Last name" name="last" />
            </div>
            <div className="mb-5">
              <Field label="Email" name="email" type="email" />
            </div>
            <div className="mb-5">
              <Field label="Phone" name="phone" type="tel" />
            </div>
            <div className="mb-6">
              <Label htmlFor="message" className="text-xs uppercase tracking-wider text-muted-foreground">
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-2 border-border focus-visible:ring-primary"
                placeholder="Tell us a little about your child — their grade, interests, and what you're hoping to find in a school."
              />
            </div>
            <Button variant="hero" size="lg" type="submit" className="w-full" disabled={loading}>
              {loading ? "Sending…" : "Send My Inquiry"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <Label htmlFor={name} className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </Label>
      <Input
        id={name}
        name={name}
        type={type}
        required
        className="mt-2 border-border focus-visible:ring-primary"
      />
    </div>
  );
}

function Info({ icon: Icon, title, text }: { icon: React.ElementType; title: string; text: string }) {
  return (
    <div className="flex gap-4">
      <div className="h-11 w-11 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{title}</div>
        <div className="text-foreground mt-1">{text}</div>
      </div>
    </div>
  );
}
