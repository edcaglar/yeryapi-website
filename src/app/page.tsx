import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Slider from "@/components/Slider";
import Services from "@/components/Services";
import WhyYerYapi from "@/components/WhyYerYapi";
import TrustMetrics from "@/components/TrustMetrics";
import ProjectExperience from "@/components/ProjectExperience";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Slider />
        <Services />
        <WhyYerYapi />
        <TrustMetrics />
        <ProjectExperience />
      </main>
      <Footer />
    </div>
  );
}
