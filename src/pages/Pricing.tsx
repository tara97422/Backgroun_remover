import PricingCard from "@/components/PricingCard";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Free",
    price: "₹0",
    features: ["3 images per day", "Standard quality", "PNG download", "Email support"],
    cta: "Get Started Free",
  },
  {
    name: "Pro",
    price: "₹499",
    period: "/month",
    features: ["Unlimited images", "HD quality", "Priority processing", "Bulk upload", "API access", "Priority support"],
    cta: "Upgrade to Pro",
    popular: true,
  },
  {
    name: "Credits",
    price: "₹99",
    period: "/10 credits",
    features: ["Pay as you go", "HD quality", "Credits never expire", "Priority support"],
    cta: "Buy Credits",
  },
];

const Pricing = () => (
  <div className="min-h-[calc(100vh-4rem)] py-20">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-heading font-bold text-foreground mb-4">
          Choose Your Plan
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Start free and scale as your needs grow. No hidden fees.
        </p>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto items-start">
        {plans.map((p, i) => (
          <PricingCard key={p.name} {...p} delay={i * 0.15} />
        ))}
      </div>
    </div>
  </div>
);

export default Pricing;
