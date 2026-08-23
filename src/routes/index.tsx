import { createFileRoute } from "@tanstack/react-router";
import { CyberBackground } from "@/components/kit/CyberBackground";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Certifications } from "@/components/sections/Certifications";
import { Education } from "@/components/sections/Timeline";
import { Achievements } from "@/components/sections/Achievements";
import { Specializations } from "@/components/sections/Specializations";
import { Resume } from "@/components/sections/Resume";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { CyberKeyUnlockIntro } from "@/components/kit/CyberKeyUnlockIntro";
import { profile, footerTagline } from "@/data/portfolio";

const title = `${profile.name} — Data Scientist · Python Developer · Cyber Security`;
const description =
  "Portfolio of a data scientist, Python developer and cyber security enthusiast — machine learning projects, security tooling and automation work.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: `${profile.name}'s Portfolio` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: "Data Scientist, Python Developer, Cyber Security Enthusiast",
          description: footerTagline,
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <>
      <CyberKeyUnlockIntro />
      <CyberBackground />
      <Nav />
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Achievements />
        <Specializations />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
