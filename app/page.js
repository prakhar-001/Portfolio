import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectSection from "@/components/ProjectSection";
import ContactSection from "@/components/ContactSection";
import { education, experience, person, siteUrl, socials, techStack } from "@/data";

// Tells search engines that this page is about Prakhar
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  name: `${person.name}, ${person.role}`,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: person.name,
    url: siteUrl,
    image: `${siteUrl}${person.photo}`,
    email: `mailto:${person.email}`,
    jobTitle: person.role,
    worksFor: {
      "@type": "Organization",
      name: experience[0].company,
      url: experience[0].url,
    },
    ...(education.show && {
      alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    }),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhopal",
      addressCountry: "IN",
    },
    knowsAbout: techStack.flatMap(({ items }) => items),
    sameAs: socials.filter((social) => social.url).map((social) => social.url),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="shell flex flex-col gap-[72px] pb-12 pt-12 md:gap-20 md:pt-16 lg:gap-24">
        <HeroSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectSection />
        {education.show ? <EducationSection /> : null}
        <ContactSection />
      </main>
      <footer className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pb-10 text-muted">
        <span>
          {person.name}, {new Date().getFullYear()}
        </span>
        <a href="#top" className="text-link">
          Back to top
        </a>
      </footer>
    </>
  );
}
