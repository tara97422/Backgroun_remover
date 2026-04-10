import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  features: string[];
  popular?: boolean;
  cta: string;
  delay?: number;
}

const PricingCard = ({ name, price, period, features, popular, cta, delay = 0 }: PricingCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className={`relative rounded-xl p-8 ${
      popular ? "gradient-primary text-primary-foreground shadow-soft scale-105" : "glass shadow-card"
    }`}
  >
    {popular && (
      <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs font-semibold px-3 py-1 rounded-full">
        Most Popular
      </span>
    )}
    <h3 className="font-heading font-bold text-xl mb-1">{name}</h3>
    <div className="flex items-baseline gap-1 mb-6">
      <span className="text-3xl font-heading font-extrabold">{price}</span>
      {period && <span className="text-sm opacity-80">{period}</span>}
    </div>
    <ul className="space-y-3 mb-8">
      {features.map((f) => (
        <li key={f} className="flex items-center gap-2 text-sm">
          <Check size={16} className={popular ? "text-primary-foreground" : "text-primary"} />
          {f}
        </li>
      ))}
    </ul>
    <Button
      variant={popular ? "secondary" : "gradient"}
      className="w-full"
    >
      {cta}
    </Button>
  </motion.div>
);

export default PricingCard;
