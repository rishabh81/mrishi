import FadeIn from "@/components/FadeIn";
import SectionTitle from "@/components/SectionTitle";
import { Target, Eye } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="section-padding bg-background">
    <div className="container mx-auto">
      <FadeIn>
        <SectionTitle label="About Us" />
      </FadeIn>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <FadeIn>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Hrishi Med-Tech Private Limited is a rapidly growing healthcare distribution company founded in 2021 with a mission to strengthen access to advanced medical technologies across India. The company bridges global medical innovation with healthcare providers through structured distribution systems, technical expertise, and dependable service support.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Within a short span, the company has established itself as a trusted channel partner for globally renowned medical device manufacturers, delivering sales, distribution, and after-sales support for advanced surgical and medical products.
          </p>
          <div className="mt-8 p-6 rounded-xl bg-section-alt border border-border">
            <p className="font-heading font-semibold text-foreground text-lg">Core Strength</p>
            <p className="text-muted-foreground mt-2">
              We don't just supply products. <span className="text-accent font-semibold">We design healthcare access ecosystems.</span>
            </p>
          </div>
        </FadeIn>

        <div className="space-y-8">
          <FadeIn delay={0.1}>
            <div className="p-6 rounded-xl glass-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center">
                  <Eye size={20} className="text-accent-foreground" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-lg">Vision</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                To be the most trusted partner for life-enhancing medical technologies, empowering healthcare professionals and improving patient outcomes across India.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="p-6 rounded-xl glass-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center">
                  <Target size={20} className="text-accent-foreground" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-lg">Mission</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                To seamlessly connect global medical innovators with the Indian healthcare ecosystem through integrity, efficiency, and service excellence while building long-term partnerships with hospitals, practitioners, and suppliers.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
