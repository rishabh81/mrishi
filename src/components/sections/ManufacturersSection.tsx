import FadeIn from "@/components/FadeIn";
import SectionTitle from "@/components/SectionTitle";
import { Network, TrendingUp, FileCheck, BarChart3, Rocket, ShieldCheck } from "lucide-react";

const services = [
  { icon: Network, label: "Distribution Architecture Design" },
  { icon: TrendingUp, label: "Regional Expansion Strategy" },
  { icon: FileCheck, label: "Procurement Access Support" },
  { icon: ShieldCheck, label: "Compliance Alignment" },
  { icon: BarChart3, label: "Market Intelligence" },
  { icon: Rocket, label: "Product Launch Support" },
];

const ManufacturersSection = () => (
  <section className="section-padding gradient-hero">
    <div className="container mx-auto">
      <FadeIn>
        <div className="mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-hero-foreground">
            For Manufacturers & Partners
          </h2>
          <p className="mt-4 text-lg text-hero-muted max-w-2xl">
            We act as <span className="text-teal-light font-semibold">growth partners</span>, not just distributors.
          </p>
          <div className="mt-4 h-1 w-16 rounded-full gradient-accent" />
        </div>
      </FadeIn>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <FadeIn key={s.label} delay={i * 0.08}>
            <div className="p-6 rounded-xl border border-hero-muted/20 bg-hero-foreground/5 backdrop-blur-sm hover:bg-hero-foreground/10 transition-colors">
              <s.icon size={24} className="text-teal-light mb-3" />
              <p className="font-heading font-semibold text-hero-foreground">{s.label}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

export default ManufacturersSection;
