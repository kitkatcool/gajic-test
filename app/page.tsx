import GajicNavbar from "./components/GajicNavbar";
import HeroSection from "./components/HeroSection";
import ShowcaseStrip from "./components/ShowcaseStrip";
import TaglineSection from "./components/TaglineSection";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import ProcessRoadmap from "./components/ProcessRoadmap";
import FAQSection from "./components/FAQSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import GajicFooter from "./components/GajicFooter";
import styles from "./gajic.module.css";

export default function GajicPage() {
  return (
    <main className={styles.page}>
      <GajicNavbar />
      <HeroSection />
      <ShowcaseStrip />
      <TaglineSection />
      <ServicesSection />
      <ProjectsSection />
      <ProcessRoadmap />
      <FAQSection />
      <TestimonialsSection />
      <ContactSection />
      <GajicFooter />
    </main>
  );
}
