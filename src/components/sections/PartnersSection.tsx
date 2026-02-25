import FadeIn from "@/components/FadeIn";
import SectionTitle from "@/components/SectionTitle";

const brands = [
  "Bard", "BD", "B. Braun", "Ambu", "Welfare Medical", "Polymed",
  "Essity", "Conmed", "Serigen Mediproducts", "Baxter", "Aesculap",
  "Quill Barbed Sutures", "Fourzone Healthcare",
];

const PartnersSection = () => (
  <section id="partners" className="section-padding bg-background">
    <div className="container mx-auto">
      <FadeIn>
        <SectionTitle
          label="Global Partner Brands"
          sub="Vendors we proudly represent across India."
        />
      </FadeIn>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {brands.map((brand, i) => (
          <FadeIn key={brand} delay={i * 0.04}>
            <div className="flex items-center justify-center p-5 rounded-xl border border-border bg-card hover:border-accent hover:shadow-sm transition-all text-center min-h-[80px]">
              <span className="font-heading font-semibold text-sm text-foreground">{brand}</span>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

export default PartnersSection;
