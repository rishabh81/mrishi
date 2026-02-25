import FadeIn from "@/components/FadeIn";
import SectionTitle from "@/components/SectionTitle";
import { User } from "lucide-react";

const leaders = [
  {
    name: "Saurabh Bharat Joshi",
    role: "Founder & Director",
    bio: "A healthcare distribution strategist and founder of Hrishi Med-Tech. With expertise spanning government procurement systems, hospital supply chains, compliance navigation, and distribution architecture, he helps brands design scalable entry strategies for the Indian healthcare ecosystem. Known for combining operational execution with policy understanding.",
  },
  {
    name: "Gautam Deshpande",
    role: "Director, Sales & Marketing",
    bio: "Brings 15+ years of leadership experience from global healthcare organizations including Abbott, Medtronic, Baxter, and GSK. He specializes in clinical strategy, people management, and market expansion initiatives.",
  },
];

const LeadershipSection = () => (
  <section id="leadership" className="section-padding bg-section-alt">
    <div className="container mx-auto">
      <FadeIn>
        <SectionTitle label="Leadership" sub="The minds driving healthcare access forward." />
      </FadeIn>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
        {leaders.map((leader, i) => (
          <FadeIn key={leader.name} delay={i * 0.15}>
            <div className="p-8 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow h-full">
              <div className="w-14 h-14 rounded-full gradient-accent flex items-center justify-center mb-5">
                <User size={24} className="text-accent-foreground" />
              </div>
              <h3 className="font-heading font-bold text-foreground text-xl">{leader.name}</h3>
              <p className="text-accent font-semibold text-sm mt-1">{leader.role}</p>
              <p className="text-muted-foreground text-sm mt-4 leading-relaxed">{leader.bio}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

export default LeadershipSection;
