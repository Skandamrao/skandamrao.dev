import { About } from "@/components/About";
import { Activities } from "@/components/Activities";
import { AmbientBackground } from "@/components/AmbientBackground";
import { BackToTop } from "@/components/BackToTop";
import { BusinessCard } from "@/components/BusinessCard";
import { Certifications } from "@/components/Certifications";
import { CommandPalette } from "@/components/CommandPalette";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { NowSection } from "@/components/NowSection";
import { Projects } from "@/components/Projects";
import { QuotesCarousel } from "@/components/QuotesCarousel";
import { Resume } from "@/components/Resume";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Skills } from "@/components/Skills";
import { portfolioConfig } from "@/data/portfolio";
import { loadGalleryItems } from "@/lib/gallery";
import { buildVCardString } from "@/lib/vcard";

export default function HomePage() {
  const vcardData = buildVCardString();
  const galleryItems = loadGalleryItems(portfolioConfig.gallery);

  return (
    <>
      <AmbientBackground />
      <ScrollProgress />
      <Navbar />
      <CommandPalette hasResume={false} />
      <main id="main-content" className="relative z-10">
        <Hero />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <NowSection />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <About />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <Skills />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <Projects />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <Experience />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <Activities />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <Certifications />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <GallerySection items={galleryItems} />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <Resume />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <QuotesCarousel />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <BusinessCard vcardData={vcardData} />
        <div className="section-divider mx-auto max-w-6xl" aria-hidden="true" />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
