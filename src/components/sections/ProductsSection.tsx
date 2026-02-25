import FadeIn from "@/components/FadeIn";
import SectionTitle from "@/components/SectionTitle";
import { Package, Syringe, Monitor, Wrench, Camera, ShieldCheck, Cpu } from "lucide-react";

const products = [
  { icon: Syringe, label: "Surgical Implants" },
  { icon: Package, label: "Medical Disposables" },
  { icon: Monitor, label: "Capital Equipment" },
  { icon: Wrench, label: "Surgical Instruments" },
  { icon: Camera, label: "Endoscopy & Scopy Support" },
  { icon: ShieldCheck, label: "Infection Control Products" },
  { icon: Cpu, label: "Advanced Surgical Devices" },
];

const ProductsSection = () => (
  <section id="products" className="section-padding bg-background">
    <div className="container mx-auto">
      <FadeIn>
        <SectionTitle label="Product & Service Portfolio" />
      </FadeIn>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p, i) => (
          <FadeIn key={p.label} delay={i * 0.06}>
            <div className="group p-6 rounded-2xl bg-card border border-border hover:border-accent hover:shadow-lg transition-all text-center">
              <div className="w-12 h-12 mx-auto rounded-xl gradient-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <p.icon size={22} className="text-accent-foreground" />
              </div>
              <p className="font-heading font-semibold text-foreground">{p.label}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

export default ProductsSection;
