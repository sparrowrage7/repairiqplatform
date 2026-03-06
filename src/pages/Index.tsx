import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar, { HeroSection, HowItWorks, AnalyticsSection, Footer } from "@/components/LandingSections";
import DeviceDiagnosis from "@/components/DeviceDiagnosis";
import CostChecker from "@/components/CostChecker";
import TechnicianNetwork from "@/components/TechnicianNetwork";

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <DeviceDiagnosis />
      <AnalyticsSection />
      <CostChecker />
      <TechnicianNetwork />
      <Footer />
    </div>
  );
};

export default Index;
