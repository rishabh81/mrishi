import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import LeadershipSection from "@/components/sections/LeadershipSection";
import PartnersSection from "@/components/sections/PartnersSection";
import SpecialitiesSection from "@/components/sections/SpecialitiesSection";
import ProductsSection from "@/components/sections/ProductsSection";
import GeographySection from "@/components/sections/GeographySection";
import ManufacturersSection from "@/components/sections/ManufacturersSection";
import ContactSection from "@/components/sections/ContactSection";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <AboutSection />
    <LeadershipSection />
    <PartnersSection />
    <SpecialitiesSection />
    <ProductsSection />
    <GeographySection />
    <ManufacturersSection />
    <ContactSection />
    <Footer />
  </div>
);

export default Index;
