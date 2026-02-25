import heroBg from "@/assets/hero-bg.jpg";
import FadeIn from "@/components/FadeIn";
import { ArrowDown } from "lucide-react";

const HeroSection = () => (
  <section
    id="home"
    className="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    {/* Background */}
    <div className="absolute inset-0">
      <img src={heroBg} alt="Operating room" className="w-full h-full object-cover" />
      <div className="absolute inset-0 gradient-hero opacity-85" />
    </div>

    <div className="relative z-10 container mx-auto px-4 py-32 md:py-40 text-center">
      <FadeIn>
        <p className="text-teal-light font-heading font-semibold tracking-widest uppercase text-sm mb-6">
          Hrishi Med-Tech Pvt. Ltd.
        </p>
      </FadeIn>

      <FadeIn delay={0.15}>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-hero-foreground leading-tight max-w-4xl mx-auto">
          Fine-Tuning Surgery.{" "}
          <span className="gradient-text">Empowering Outcomes.</span>
        </h1>
      </FadeIn>

      <FadeIn delay={0.3}>
        <p className="mt-6 md:mt-8 text-hero-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Enabling hospitals, surgeons, and healthcare institutions with reliable access to advanced medical technologies, surgical solutions, and precision healthcare products.
        </p>
      </FadeIn>

      <FadeIn delay={0.45}>
        <a
          href="#about"
          className="inline-flex items-center gap-2 mt-10 px-8 py-3 rounded-full gradient-accent text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          Discover More <ArrowDown size={16} />
        </a>
      </FadeIn>
    </div>

    {/* Scroll indicator */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-hero-muted">
      <ArrowDown size={20} />
    </div>
  </section>
);

export default HeroSection;
