import { Cpu, ArrowRight, Zap, Shield, TrendingUp, ChevronRight, Globe } from "lucide-react";
import { useCurrency, type CurrencyCode } from "@/contexts/CurrencyContext";

export default function Navbar() {
  const { currency, setCurrency, allCurrencies } = useCurrency();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-border/30">
      <div className="section-container flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2">
          <Cpu className="w-6 h-6 text-primary" />
          <span className="font-bold text-lg text-foreground">RepairIQ</span>
        </a>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6">
            {["How It Works", "Diagnosis", "Analytics", "Cost Checker", "Technicians"].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors">{item}</a>
            ))}
          </div>
          <div className="relative flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-muted-foreground" />
            <select
              value={currency.code}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-secondary/50 border border-border rounded-md px-2 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 appearance-none cursor-pointer pr-6"
            >
              {allCurrencies.map(c => (
                <option key={c.code} value={c.code}>{c.symbol} {c.code}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 relative">
      <div className="section-container text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/50 bg-secondary/30 mb-8">
          <Cpu className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">AI-Powered Device Intelligence</span>
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
          Repair Smarter.<br />
          <span className="gradient-text">Reduce Waste.</span><br />
          Extend Device Life.
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
          An AI-powered repair intelligence platform that predicts repair success, estimates fair repair costs, and connects users with trusted technicians.
        </p>
        <a href="#diagnosis"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-primary-foreground text-lg transition-transform hover:scale-105"
          style={{ background: "linear-gradient(135deg, hsl(174 100% 50%), hsl(145 100% 50%))" }}>
          Analyze My Device <ArrowRight className="w-5 h-5" />
        </a>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          {[
            { value: "45M+", label: "Tons of e-waste yearly" },
            { value: "40%", label: "Devices potentially repairable" },
            { value: "$10B+", label: "Lost to unnecessary replacements" },
          ].map(s => (
            <div key={s.label} className="glass-card p-6 text-center">
              <div className="text-3xl font-bold gradient-text mb-1">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    { icon: <Cpu className="w-6 h-6" />, title: "Input Device Details", desc: "Enter your device model and describe the issue you're experiencing." },
    { icon: <Zap className="w-6 h-6" />, title: "AI Analysis", desc: "Our AI analyzes repair probability, cost estimates, and failure patterns." },
    { icon: <Shield className="w-6 h-6" />, title: "Get Recommendations", desc: "Receive repair predictions, fair cost ranges, and certified technician matches." },
    { icon: <TrendingUp className="w-6 h-6" />, title: "Track & Compare", desc: "Compare quotes, track repair analytics, and make data-driven decisions." },
  ];
  return (
    <section id="how-it-works" className="py-20 relative">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"><span className="gradient-text">How It Works</span></h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Four simple steps to smarter device repair decisions.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={i} className="glass-card p-6 text-center relative group hover:border-primary/30 transition-all">
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center text-primary bg-primary/10">{s.icon}</div>
              <div className="text-xs font-mono text-primary/60 mb-2">Step {i + 1}</div>
              <h3 className="text-base font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
              {i < 3 && <ChevronRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/30" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AnalyticsSection() {
  const stats = [
    { label: "Average Repair Success Rate", value: "87%", desc: "Across all device categories" },
    { label: "Most Common Issue", value: "Screen Damage", desc: "34% of all repair requests" },
    { label: "Cost Savings", value: "42%", desc: "Average saved vs replacement" },
    { label: "Devices Analyzed", value: "2.4M+", desc: "Total devices processed by AI" },
    { label: "Technicians Verified", value: "12,000+", desc: "Across 45 countries" },
    { label: "User Satisfaction", value: "4.8/5", desc: "Based on 50K+ reviews" },
  ];
  return (
    <section id="analytics" className="py-20 relative">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"><span className="gradient-text">Repair Analytics Dashboard</span></h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Real-time intelligence from millions of repair data points.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map(s => (
            <div key={s.label} className="glass-card p-6 hover:border-primary/30 transition-all">
              <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
              <p className="text-2xl font-bold gradient-text mb-1">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-12 border-t border-border/30">
      <div className="section-container text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Cpu className="w-5 h-5 text-primary" />
          <span className="font-bold text-foreground">RepairIQ Intelligence</span>
        </div>
        <p className="text-sm text-muted-foreground">AI-powered repair intelligence for a more sustainable future.</p>
        <p className="text-xs text-muted-foreground/50 mt-4">© 2026 RepairIQ. All rights reserved.</p>
      </div>
    </footer>
  );
}
