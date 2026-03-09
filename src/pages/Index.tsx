import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  Settings,
  DollarSign,
  CheckCircle2,
  Shield,
  Zap,
  Users,
  MapPin,
  MessageCircle,
  UserPlus,
  Link2,
  BarChart3,
  Rocket,
  FileText,
  ShieldCheck,
  LineChart,
  Package,
  Building2,
  CreditCard,
  Quote,
  Clock,
  Handshake,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImg from "@/assets/hero-automotive.jpg";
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

const stats = [
  { icon: Users, value: "500+", label: "Service Partners" },
  { icon: TrendingUp, value: "₹100Cr+", label: "Transactions Processed" },
  { icon: MapPin, value: "50+", label: "Cities Covered" },
  { icon: Shield, value: "99.9%", label: "Uptime" },
];

const services = [
  {
    icon: TrendingUp,
    title: "Cash Flow Optimization",
    description: "Streamline your workshop's finances with real-time cash flow tracking, automated invoicing, and smart payment scheduling.",
  },
  {
    icon: Settings,
    title: "Service Operations Management",
    description: "End-to-end management of service operations — from job cards to parts inventory and customer communication.",
  },
  {
    icon: DollarSign,
    title: "Smarter Financial Solutions",
    description: "Access working capital, manage insurance claims faster, and leverage data-driven insights for business growth.",
  },
];

const whyUs = [
  "Built specifically for the automotive aftermarket",
  "Deep integration with insurance claim workflows",
  "Real-time dashboard with actionable insights",
  "Seamless onboarding with zero downtime",
  "Dedicated support team for every partner",
  "Bank-grade security and data protection",
];

const partners = [
  "ICICI Lombard", "Bajaj Allianz", "HDFC Ergo", "New India Assurance",
  "Reliance General", "TATA AIG", "Maruti Suzuki", "Hyundai",
  "Mahindra", "Toyota", "Honda", "Kia",
];

const howItWorks = [
  { icon: UserPlus, step: "01", title: "Sign Up", description: "Register your workshop on GearMonkey in under 5 minutes with minimal documentation." },
  { icon: Link2, step: "02", title: "Connect Workshop", description: "Link your service center, upload documents, and configure your business profile." },
  { icon: BarChart3, step: "03", title: "Manage Finances", description: "Track cash flow, process insurance claims, and manage invoices from a single dashboard." },
  { icon: Rocket, step: "04", title: "Grow Business", description: "Leverage insights, access working capital, and scale your operations confidently." },
];

const platformFeatures = [
  { icon: FileText, title: "Automated Invoicing", description: "Generate GST-compliant invoices automatically for every job card and service rendered." },
  { icon: ShieldCheck, title: "Insurance Claim Tracking", description: "Track claim status in real-time across 15+ insurance partners with automated follow-ups." },
  { icon: LineChart, title: "Real-time Analytics", description: "Comprehensive dashboards showing revenue trends, operational efficiency, and growth metrics." },
  { icon: Package, title: "Inventory Management", description: "Track spare parts inventory, set reorder alerts, and manage vendor relationships seamlessly." },
  { icon: Building2, title: "Multi-branch Support", description: "Manage multiple workshop locations from a single account with branch-level reporting." },
  { icon: CreditCard, title: "Payment Gateway", description: "Accept payments via UPI, cards, net banking, and wallets with instant settlement." },
];

const expandedStats = [
  { value: "₹100Cr+", label: "Transactions Processed", icon: TrendingUp },
  { value: "10,000+", label: "Claims Settled", icon: ShieldCheck },
  { value: "500+", label: "Workshop Partners", icon: Users },
  { value: "50+", label: "Cities Covered", icon: MapPin },
  { value: "24/7", label: "Support Available", icon: Clock },
  { value: "15+", label: "Insurance Partners", icon: Handshake },
];

const testimonials = [
  {
    quote: "GearMonkey transformed how we handle insurance claims. What used to take weeks now happens in days. Our cash flow has never been better.",
    name: "Rajesh Kumar",
    role: "Owner, Kumar Auto Works, Delhi",
  },
  {
    quote: "The automated invoicing and real-time analytics helped us identify revenue leaks we didn't even know existed. Highly recommend!",
    name: "Priya Sharma",
    role: "Manager, SpeedFix Motors, Mumbai",
  },
  {
    quote: "Managing 3 branches used to be a nightmare. GearMonkey's multi-branch dashboard gives me complete visibility across all locations.",
    name: "Vikram Singh",
    role: "Director, AutoCare Network, Bangalore",
  },
];

const faqs = [
  {
    question: "What is GearMonkey?",
    answer: "GearMonkey is India's leading fintech platform designed specifically for automotive service providers. We help workshops optimize cash flow, manage insurance claims, track operations, and grow their business through technology-driven solutions.",
  },
  {
    question: "How long does it take to get started?",
    answer: "You can sign up and configure your workshop profile in under 5 minutes. Our onboarding team will guide you through the setup process with zero downtime to your existing operations.",
  },
  {
    question: "Which insurance companies does GearMonkey support?",
    answer: "We partner with 15+ major insurance providers including ICICI Lombard, Bajaj Allianz, HDFC Ergo, New India Assurance, Reliance General, TATA AIG, and more. New partners are added regularly.",
  },
  {
    question: "Is my financial data secure on GearMonkey?",
    answer: "Absolutely. We use bank-grade encryption (AES-256) and follow strict data protection protocols. All data is stored on secure, SOC 2 compliant servers with regular security audits.",
  },
  {
    question: "Can I manage multiple workshop branches?",
    answer: "Yes! GearMonkey's multi-branch support lets you manage all your locations from a single account. Each branch gets its own dashboard while you get consolidated reporting across all locations.",
  },
  {
    question: "What kind of support does GearMonkey offer?",
    answer: "We provide 24/7 support via WhatsApp, email, and phone. Every partner gets a dedicated account manager who helps with onboarding, training, and ongoing support.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Automotive workshop" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
              Fintech for Automotive
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6">
              Shift Gears with{" "}
              <span className="text-gradient">Smarter Cash Flow</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
              GearMonkey empowers automotive service providers with cutting-edge fintech solutions to optimize operations, accelerate payments, and drive growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button size="lg" className="glow-green text-base font-semibold px-8 h-12">
                  Get Started
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="text-base h-12 px-8">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 -mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-card rounded-2xl border border-border p-6 sm:p-8 glow-green-lg">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="mx-auto mb-2 text-primary" size={28} />
                  <div className="font-heading text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn>
              <div>
                <span className="text-primary text-sm font-semibold uppercase tracking-wider">Who We Are</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-6">
                  Driving Financial Innovation in the Automotive World
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  GearMonkey is India's leading fintech platform purpose-built for automotive service providers. We bridge the gap between workshops, insurance companies, and OEMs — making the entire service ecosystem financially smarter.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  From multi-brand workshops to authorized service centers, our platform processes thousands of transactions daily, ensuring partners get paid faster and manage operations better.
                </p>
                <Link to="/about">
                  <Button variant="outline" className="group">
                    Discover Our Story
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden border border-border">
                <img src={aboutImg} alt="Automotive fintech dashboard" className="w-full h-80 lg:h-[420px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-card/50">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">How It Works</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Get Started in 4 Simple Steps
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {howItWorks.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.12}>
                <div className="relative text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5">
                    <item.icon className="text-primary" size={28} />
                  </div>
                  <span className="font-heading text-4xl font-bold text-primary/20 absolute top-0 right-4 lg:right-2">{item.step}</span>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Solutions</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Built for the Automotive Ecosystem
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, i) => (
              <FadeIn key={service.title} delay={i * 0.15}>
                <div className="group bg-card rounded-2xl border border-border p-8 h-full hover:border-primary/40 transition-all duration-300 hover:glow-green">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="text-primary" size={28} />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="section-padding bg-card/50">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Platform Features</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Everything You Need to Run Your Workshop
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A comprehensive suite of tools designed to digitize every aspect of your automotive service business.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {platformFeatures.map((feature, i) => (
              <FadeIn key={feature.title} delay={i * 0.1}>
                <div className="bg-card rounded-2xl border border-border p-6 hover:border-primary/30 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why GearMonkey */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeIn>
              <div>
                <span className="text-primary text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-8">
                  The Engine Behind Smarter Workshops
                </h2>
                <div className="space-y-4">
                  {whyUs.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.4 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="text-primary mt-0.5 shrink-0" size={20} />
                      <span className="text-foreground/90">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-card rounded-2xl border border-border p-8 lg:p-10">
                <Zap className="text-primary mb-4" size={36} />
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Ready to Transform Your Workshop?</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Join 500+ partners already using GearMonkey to optimize their business operations and cash flow.
                </p>
                <Link to="/contact">
                  <Button className="glow-green">
                    Talk to Us <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Numbers That Matter */}
      <section className="section-padding bg-card/50">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Impact</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Numbers That Matter
            </h2>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
            {expandedStats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="text-center bg-card rounded-2xl border border-border p-6 lg:p-8">
                  <stat.icon className="mx-auto mb-3 text-primary" size={32} />
                  <div className="font-heading text-3xl sm:text-4xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Testimonials</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
              What Our Partners Say
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.15}>
                <div className="bg-card rounded-2xl border border-border p-8 h-full flex flex-col">
                  <Quote className="text-primary/30 mb-4" size={32} />
                  <p className="text-foreground/90 leading-relaxed flex-1 mb-6">"{t.quote}"</p>
                  <div>
                    <div className="font-heading font-semibold text-foreground">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Marquee */}
      <section className="section-padding bg-card/50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Trusted Partners</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Our Partner Network
            </h2>
          </FadeIn>
        </div>
        <div className="relative">
          <div className="flex animate-scroll-left">
            {[...partners, ...partners].map((partner, i) => (
              <div
                key={i}
                className="shrink-0 mx-4 px-8 py-4 rounded-xl bg-card border border-border text-sm font-medium text-muted-foreground whitespace-nowrap"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto">
          <FadeIn className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">FAQ</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Frequently Asked Questions
            </h2>
          </FadeIn>

          <FadeIn>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl border border-border px-6">
                  <AccordionTrigger className="text-foreground font-medium hover:text-primary text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>

      {/* Bold Quote Banner */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5" />
        <div className="relative max-w-5xl mx-auto px-4 text-center">
          <FadeIn>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              "SHIFT GEARS WITH{" "}
              <span className="text-gradient">SMARTER CASH FLOW</span>"
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-2xl mx-auto">
              No road is too tough with the right financial horsepower.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Let's Build the Future of Automotive Finance
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Whether you're a workshop owner, insurance provider, or OEM — GearMonkey has a solution for you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="glow-green text-base font-semibold px-8 h-12 w-full sm:w-auto">
                  <MessageCircle size={18} />
                  WhatsApp Us
                </Button>
              </a>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="text-base h-12 px-8 w-full sm:w-auto">
                  Contact Us
                </Button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
