import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Slider from "@/components/Slider";
import CompanyOverview from "@/components/CompanyOverview";
import Services from "@/components/Services";
import WhyYerYapi from "@/components/WhyYerYapi";
import TrustMetrics from "@/components/TrustMetrics";
import EquipmentSummary from "@/components/EquipmentSummary";
import ProjectExperience from "@/components/ProjectExperience";
import ReferencesSection from "@/components/ReferencesSection";
import WorkProcess from "@/components/WorkProcess";
import FinalCta from "@/components/FinalCta";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Slider />
        <CompanyOverview />
        <Services />
        <WhyYerYapi />
        <TrustMetrics />
        <EquipmentSummary />
        <ProjectExperience />
        <ReferencesSection />
        <WorkProcess />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
