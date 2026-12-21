import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import MoleculeBackground from "@/components/MoleculeBackground";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import CertificationsSection from "@/components/CertificationsSection";
import EducationSection from "@/components/EducationSection";
import GoalsSection from "@/components/GoalsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background text-foreground relative">
    <MoleculeBackground />
    <ScrollProgress />
    <Navbar />
    <main className="relative z-10">
      <HeroSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <CertificationsSection />
      <EducationSection />
      <GoalsSection />
      <ContactSection />
    </main>
    <div className="relative z-10">
      <Footer />
    </div>
  </div>
);

export default Index;
