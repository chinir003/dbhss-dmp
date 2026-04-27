import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Contact } from "@/components/site/Contact";
import campusImg from "@/assets/campus-aerial.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Visit · Ashford Hall, New Haven CT" },
      {
        name: "description",
        content:
          "Schedule a private tour, request information, or contact Ashford Hall's admissions office. Located at 120 Ashford Lane, New Haven, Connecticut.",
      },
      { property: "og:title", content: "Contact Ashford Hall" },
      { property: "og:description", content: "Visit our New Haven campus, request a viewbook, or speak with our admissions team." },
      { property: "og:image", content: campusImg },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: campusImg },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contact & Visit"
        title="The best way to know is to walk our halls."
        subtitle="Schedule a private tour, attend an open house, or simply send us a note. We try to respond personally within two business days."
        image={campusImg}
      />
      <Contact />
    </SiteLayout>
  );
}
