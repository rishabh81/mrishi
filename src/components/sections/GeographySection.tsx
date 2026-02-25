import FadeIn from "@/components/FadeIn";
import SectionTitle from "@/components/SectionTitle";
import { MapPin } from "lucide-react";

const cities = [
  "Pune", "PCMC", "Mumbai", "Navi Mumbai", "Thane", "Kalyan-Dombivali",
  "Nashik", "Sangamner", "Ahilyanagar", "Dhule", "Jalgaon", "Sambhaji Nagar",
  "Akola", "Solapur", "Kolhapur", "Sangli", "Satara", "Miraj", "Karad",
  "Konkan", "Goa", "Belgaum", "Jaipur",
];

const GeographySection = () => (
  <section className="section-padding bg-section-alt">
    <div className="container mx-auto">
      <FadeIn>
        <SectionTitle label="Geographical Presence" sub="Serving healthcare providers across Western & Central India." />
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="flex flex-wrap gap-3">
          {cities.map((city) => (
            <span
              key={city}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium text-foreground hover:border-accent transition-colors"
            >
              <MapPin size={14} className="text-accent" />
              {city}
            </span>
          ))}
        </div>
      </FadeIn>
    </div>
  </section>
);

export default GeographySection;
