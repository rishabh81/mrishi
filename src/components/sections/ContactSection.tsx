import FadeIn from "@/components/FadeIn";
import SectionTitle from "@/components/SectionTitle";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="section-padding bg-background">
    <div className="container mx-auto">
      <FadeIn>
        <SectionTitle label="Contact Us" sub="Let's discuss how we can partner with you." />
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="max-w-2xl">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-accent-foreground" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground">Office Address</h4>
                <p className="text-muted-foreground text-sm mt-1">
                  3rd Floor, Office No. 313, Cross Road,<br />
                  Bhumkar Chowk, Wakad, Pune – 411057
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center shrink-0">
                <Mail size={18} className="text-accent-foreground" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground">Email</h4>
                <a href="mailto:saurabh.joshi@hrishimt.com" className="text-accent hover:underline text-sm mt-1 block">
                  saurabh.joshi@hrishimt.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center shrink-0">
                <Phone size={18} className="text-accent-foreground" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground">Phone</h4>
                <p className="text-muted-foreground text-sm mt-1">
                  <a href="tel:+919860731597" className="hover:text-accent transition-colors">+91-9860731597</a>
                  {" / "}
                  <a href="tel:+919869085888" className="hover:text-accent transition-colors">+91-9869085888</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </div>
  </section>
);

export default ContactSection;
