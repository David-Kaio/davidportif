import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CompanyLogosSection from "@/components/CompanyLogosSection";
import WorksSection from "@/components/WorksSection";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import InteractionEffects from "@/components/InteractionEffects";

const Index = () => {
  return (
    <div className="portfolio-page min-h-screen">
      <InteractionEffects />
      <Navbar />
      <div className="interactive-grid-zone">
        <HeroSection />
        <AboutSection />
      </div>
      <CompanyLogosSection />
      <div className="interactive-grid-zone">
        <WorksSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
