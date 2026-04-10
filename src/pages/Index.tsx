import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Zap, Shield, Image, Download, Sparkles, Clock } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";
import PricingCard from "@/components/PricingCard";
import UploadZone from "@/components/UploadZone";
import logo from "@/assets/logo.png";

const features = [
  { icon: Zap, title: "One-Click Removal", description: "Upload your image, click once, and get a transparent background in seconds." },
  { icon: Clock, title: "Lightning Fast", description: "AI-powered processing delivers results in under 10 seconds." },
  { icon: Shield, title: "Privacy First", description: "Images are auto-deleted after processing. We never store your files." },
  { icon: Image, title: "HD Quality", description: "Get pixel-perfect results with no quality loss on edges and details." },
  { icon: Download, title: "Instant Download", description: "Download your transparent PNG immediately after processing." },
  { icon: Sparkles, title: "AI Precision", description: "Advanced AI detects subjects accurately, even with complex backgrounds." },
];

const plans = [
  {
    name: "Free",
    price: "₹0",
    features: ["3 images per day", "Standard quality", "PNG download", "Email support"],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "₹499",
    period: "/month",
    features: ["Unlimited images", "HD quality", "Priority processing", "Bulk upload", "API access"],
    cta: "Upgrade to Pro",
    popular: true,
  },
  {
    name: "Credits",
    price: "₹99",
    period: "/10 credits",
    features: ["Pay as you go", "HD quality", "No expiry", "Priority support"],
    cta: "Buy Credits",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-hero relative overflow-hidden">
        <div className="container mx-auto px-4 pt-20 pb-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.img
              src={logo}
              alt="SnapCut AI"
              className="h-14 mx-auto mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
            <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-foreground leading-tight mb-6">
              Remove Backgrounds{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-snap-green-300 to-snap-green-400">
                Instantly with AI
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
              Upload any image and get a clean, transparent background in one click. 
              No design skills needed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link to="/editor">
                <Button variant="hero" size="lg" className="px-8">
                  Try It Free
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" size="lg">
                  View Pricing
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Upload Zone Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-2xl mx-auto"
          >
            <UploadZone onFileSelect={() => window.location.href = "/editor"} />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Why Choose SnapCut AI?
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Built for speed, precision, and simplicity. Remove backgrounds like a pro.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-muted-foreground">Start free. Upgrade when you need more.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto items-start">
            {plans.map((p, i) => (
              <PricingCard key={p.name} {...p} delay={i * 0.15} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Ready to Remove Backgrounds?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Join thousands of creators using SnapCut AI every day.
            </p>
            <Link to="/editor">
              <Button variant="hero" size="lg" className="px-10">
                Start for Free
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
