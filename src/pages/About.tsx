import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Wrench, Shield, Handshake } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import aboutImg from "@/assets/about-automotive.jpg";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const valueProps = [
  {
    icon: Wrench,
    title: "For Automotive Service Providers",
    description: "Manage your workshop finances, track job cards, and receive payments faster. Our platform integrates directly with your workflow to eliminate cash flow gaps.",
  },
  {
    icon: Shield,
    title: "For Insurance Service Providers",
    description: "Streamline claim settlements, reduce turnaround times, and build stronger relationships with repair networks through our digital-first platform.",
  },
  {
    icon: Handshake,
    title: "For Allied Businesses",
    description: "Parts suppliers, paint shops, and ancillary businesses can leverage our network for faster payments and broader market access.",
  },
];

const insurancePartners = [
  "ICICI Lombard", "Bajaj Allianz", "HDFC Ergo", "New India Assurance",
  "Reliance General", "TATA AIG", "Oriental Insurance", "United India",
];

const autoPartners = [
  "Maruti Suzuki", "Hyundai", "Mahindra", "Toyota",
  "Honda", "Kia", "Tata Motors", "MG Motor",
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              No Road is Too Tough with the Right{" "}
              <span className="text-gradient">Financial Horsepower</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're building India's most trusted fintech platform for the automotive aftermarket ecosystem.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Description */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn>
              <div>
                <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Story</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-6">
                  Reimagining Automotive Finance
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  GearMonkey was born from a simple observation: automotive service providers deserve better financial tools. The aftermarket industry — worth over $15 billion in India — still relies on manual processes, delayed payments, and fragmented operations.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We set out to change that. Our platform digitizes the entire financial lifecycle of a workshop — from service booking and job card creation to insurance claim settlement and payment disbursement.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, GearMonkey serves 500+ partners across 50+ cities, processing over ₹100 crores in transactions. But we're just getting started.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="rounded-2xl overflow-hidden border border-border">
                <img src={aboutImg} alt="Automotive technology" className="w-full h-80 lg:h-[400px] object-cover" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="section-padding bg-card/50">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Who We Serve</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Solutions for Every Stakeholder
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {valueProps.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.15}>
                <div className="bg-card rounded-2xl border border-border p-8 h-full hover:border-primary/40 transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <item.icon className="text-primary" size={28} />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Partners */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Insurance Network</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Insurance Partners
            </h2>
          </FadeIn>
          <FadeIn>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {insurancePartners.map((name) => (
                <div key={name} className="bg-card rounded-xl border border-border p-6 text-center hover:border-primary/30 transition-colors">
                  <span className="text-sm font-medium text-muted-foreground">{name}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Auto Partners */}
      <section className="section-padding bg-card/50">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Automobile Network</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Automobile Partners
            </h2>
          </FadeIn>
          <FadeIn>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {autoPartners.map((name) => (
                <div key={name} className="bg-card rounded-xl border border-border p-6 text-center hover:border-primary/30 transition-colors">
                  <span className="text-sm font-medium text-muted-foreground">{name}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
