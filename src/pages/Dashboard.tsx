import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CreditCard, Image, TrendingUp, Crown } from "lucide-react";

const stats = [
  { icon: Image, label: "Images Processed", value: "0" },
  { icon: CreditCard, label: "Credits Remaining", value: "3" },
  { icon: TrendingUp, label: "This Month", value: "0" },
  { icon: Crown, label: "Plan", value: "Free" },
];

const Dashboard = () => (
  <div className="min-h-[calc(100vh-4rem)] py-12">
    <div className="container mx-auto px-4 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's your usage overview.</p>
          </div>
          <Button variant="gradient">Upgrade Plan</Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-6 shadow-card"
            >
              <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center mb-3">
                <s.icon className="text-primary-foreground" size={18} />
              </div>
              <p className="text-2xl font-heading font-bold text-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="glass rounded-xl p-8 shadow-card text-center">
          <Crown className="mx-auto text-primary mb-4" size={40} />
          <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
            Upgrade to Pro
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Get unlimited background removals, HD quality, and priority processing.
          </p>
          <Button variant="hero" size="lg">Upgrade Now — ₹499/mo</Button>
        </div>
      </motion.div>
    </div>
  </div>
);

export default Dashboard;
