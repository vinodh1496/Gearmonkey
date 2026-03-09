import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import logo from "@/assets/gearmonkey-logo.webp";

const Login = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-20 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md mx-4"
        >
          <div className="bg-card rounded-2xl border border-border p-8 sm:p-10">
            <div className="text-center mb-8">
              <img src={logo} alt="GearMonkey" className="h-16 w-16 mx-auto mb-4 rounded-lg" />
              <h1 className="font-heading text-2xl font-bold text-foreground">Welcome Back</h1>
              <p className="text-sm text-muted-foreground mt-1">Sign in to your GearMonkey account</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" className="h-12 bg-secondary border-border" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" className="h-12 bg-secondary border-border" />
              </div>

              <Button type="submit" className="w-full h-12 text-base font-semibold glow-green">
                <LogIn size={18} />
                Sign In
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Don't have an account?{" "}
              <Link to="/contact" className="text-primary hover:underline font-medium">Contact Us</Link>
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Login;
