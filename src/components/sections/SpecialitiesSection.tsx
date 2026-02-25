import FadeIn from "@/components/FadeIn";
import SectionTitle from "@/components/SectionTitle";
import {
  Stethoscope, Heart, Activity, Brain, Scissors, Syringe,
  MonitorSpeaker, Thermometer, Eye, Radio, Ear,
} from "lucide-react";

const specialities = [
  { icon: Scissors, label: "General Surgery" },
  { icon: Heart, label: "Gynecology & Gynec Surgery" },
  { icon: Activity, label: "Urology & Uro Surgery" },
  { icon: Stethoscope, label: "Plastic Surgery" },
  { icon: Syringe, label: "Oncology Surgery" },
  { icon: Brain, label: "Neuro Surgery" },
  { icon: MonitorSpeaker, label: "GI Surgery" },
  { icon: Thermometer, label: "Critical Care" },
  { icon: Eye, label: "Anesthesia" },
  { icon: Radio, label: "Interventional Radiology" },
  { icon: Ear, label: "ENT Surgery" },
];

const SpecialitiesSection = () => (
  <section id="specialities" className="section-padding bg-section-alt">
    <div className="container mx-auto">
      <FadeIn>
        <SectionTitle label="Specialities We Serve" />
      </FadeIn>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {specialities.map((s, i) => (
          <FadeIn key={s.label} delay={i * 0.04}>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-accent transition-colors">
              <s.icon size={20} className="text-accent shrink-0" />
              <span className="text-sm font-medium text-foreground">{s.label}</span>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

export default SpecialitiesSection;
