import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto section-padding">
      <div className="grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-xl font-heading font-bold mb-4">
            Hrishi <span className="text-teal-light">Med-Tech</span>
          </h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Fine-Tuning Surgery. Empowering Outcomes. A trusted partner for advanced medical technologies across India.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            {["About", "Leadership", "Partners", "Specialities", "Products", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="hover:text-teal-light transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-primary-foreground/70">
            <p className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-teal-light" />
              3rd Floor, Office No. 313, Cross Road, Bhumkar Chowk, Wakad, Pune – 411057
            </p>
            <p className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-teal-light" />
              saurabh.joshi@hrishimt.com
            </p>
            <p className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-teal-light" />
              +91-9860731597
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} Hrishi Med-Tech Private Limited. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
