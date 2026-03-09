import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-20 min-h-[80vh] flex items-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Get in Touch</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mt-3 mb-6">
              Let's Talk Business
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-12">
              Whether you're looking to partner with us, need support, or just want to learn more — we'd love to hear from you.
            </p>

            <div className="space-y-6">
              {/* WhatsApp CTA */}
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="glow-green text-base font-semibold px-10 h-14 w-full sm:w-auto">
                  <MessageCircle size={20} />
                  Chat on WhatsApp
                </Button>
              </a>

              <div className="pt-8 space-y-6">
                <div className="bg-card rounded-2xl border border-border p-6 max-w-md mx-auto">
                  <div className="flex items-center gap-4 justify-center">
                    <Mail className="text-primary" size={22} />
                    <div className="text-left">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Email</p>
                      <a href="mailto:contact@gearmonkey.in" className="text-foreground font-medium hover:text-primary transition-colors">
                        contact@gearmonkey.in
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-2xl border border-border p-6 max-w-md mx-auto">
                  <div className="flex items-center gap-4 justify-center">
                    <MapPin className="text-primary" size={22} />
                    <div className="text-left">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Company</p>
                      <p className="text-foreground font-medium">GearMonkey Technologies Pvt. Ltd.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
