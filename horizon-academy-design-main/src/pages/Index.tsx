import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Programs } from "@/components/site/Programs";
import { Campus } from "@/components/site/Campus";
import { StudentLife } from "@/components/site/StudentLife";
import { Admissions } from "@/components/site/Admissions";
import { News } from "@/components/site/News";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Horizon International Academy | International School in Geneva";
    const meta = document.querySelector('meta[name="description"]');
    const content =
      "Horizon International Academy is an IB and Cambridge school in Geneva, founded in 2012. A small, internationally-minded community of curious students and dedicated teachers.";
    if (meta) meta.setAttribute("content", content);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = content;
      document.head.appendChild(m);
    }
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Campus />
      <StudentLife />
      <Admissions />
      <News />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
