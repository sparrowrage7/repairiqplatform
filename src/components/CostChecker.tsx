import { useState } from "react";
import { Search, X, DollarSign, TrendingUp, AlertTriangle, CheckCircle, AlertCircle, Wrench } from "lucide-react";
import { searchDevices, detectDeviceCategory, getRepairEstimate, type DeviceInfo } from "@/data/devices";
import { useCurrency } from "@/contexts/CurrencyContext";

const DEVICE_TYPES = ["Smartphone", "Laptop", "Tablet", "Smartwatch", "Headphones", "Gaming Console", "Other"];

const ISSUE_SUGGESTIONS_COST = [
  "Battery Replacement", "Screen Damage", "Charging Port Issue",
  "Motherboard Issue", "Camera Issue", "Speaker Issue",
  "Water Damage", "Software Issue", "Overheating",
  "Button not working", "Microphone issue",
];

function matchIssueToCostCategory(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("battery") || lower.includes("drain")) return "Battery Replacement";
  if (lower.includes("screen") || lower.includes("display") || lower.includes("crack")) return "Screen Damage";
  if (lower.includes("charg") || lower.includes("port") || lower.includes("plug")) return "Charging Port Issue";
  if (lower.includes("motherboard") || lower.includes("board") || lower.includes("logic")) return "Motherboard Issue";
  if (lower.includes("camera") || lower.includes("lens")) return "Camera Issue";
  if (lower.includes("speaker") || lower.includes("audio") || lower.includes("sound")) return "Speaker Issue";
  if (lower.includes("water") || lower.includes("liquid")) return "Water Damage";
  if (lower.includes("software") || lower.includes("update") || lower.includes("boot")) return "Software Issue";
  return "Other";
}

export default function CostChecker() {
  const { format, currency } = useCurrency();
  const [deviceType, setDeviceType] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [issue, setIssue] = useState("");
  const [issueSuggestions, setIssueSuggestions] = useState<string[]>([]);
  const [showIssueSuggestions, setShowIssueSuggestions] = useState(false);
  const [quote, setQuote] = useState("");
  const [result, setResult] = useState<{ min: number; max: number; avg: number; fairness: string; color: string } | null>(null);
  const [suggestions, setSuggestions] = useState<DeviceInfo[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleModelChange = (v: string) => {
    setModel(v);
    setSuggestions(searchDevices(v));
    setShowSuggestions(true);
    setResult(null);
    if (!deviceType) {
      const cat = detectDeviceCategory(v);
      if (cat !== "Generic Electronic Device") setDeviceType(cat);
    }
  };

  const handleIssueChange = (v: string) => {
    setIssue(v);
    setResult(null);
    if (v.trim()) {
      const lower = v.toLowerCase();
      setIssueSuggestions(ISSUE_SUGGESTIONS_COST.filter(s => s.toLowerCase().includes(lower)));
    } else {
      setIssueSuggestions(ISSUE_SUGGESTIONS_COST.slice(0, 6));
    }
    setShowIssueSuggestions(true);
  };

  const checkFairness = () => {
    if (!deviceType || !issue || !quote) return;
    const cat = deviceType === "Other" ? "Smartphone" : deviceType;
    const mappedIssue = matchIssueToCostCategory(issue);
    const est = getRepairEstimate(cat, mappedIssue);
    const q = parseFloat(quote);
    // Quote is in user's selected currency, convert to USD for comparison
    const qUSD = q / currency.rate;
    let fairness = "Fair Price", color = "fair";
    if (qUSD < est.minCost * 0.6) { fairness = "Suspiciously Low"; color = "suspicious"; }
    else if (qUSD > est.maxCost * 1.2) { fairness = "Overpriced"; color = "overpriced"; }
    else if (qUSD > est.maxCost) { fairness = "Slightly Overpriced"; color = "overpriced"; }
    setResult({ min: est.minCost, max: est.maxCost, avg: est.avgCost, fairness, color });
  };

  // Convert quote from selected currency to USD for slider positioning
  const quoteUSD = (parseFloat(quote) || 0) / currency.rate;

  return (
    <section id="cost-checker" className="py-20 relative">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"><span className="gradient-text">Repair Cost Fairness Checker</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Compare your repair quote against market averages to see if you're getting a fair deal.</p>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-6 md:p-8 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Device Type</label>
                <select value={deviceType} onChange={(e) => { setDeviceType(e.target.value); setResult(null); }}
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none">
                  <option value="">Select type</option>
                  {DEVICE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Device Brand</label>
                <input value={brand} onChange={(e) => { setBrand(e.target.value); setResult(null); }} placeholder="e.g., Apple, Samsung, Dell"
                  className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
            </div>
            <div className="relative">
              <label className="block text-sm font-medium text-foreground/80 mb-2">Device Model</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input value={model} onChange={(e) => handleModelChange(e.target.value)}
                  onFocus={() => { setSuggestions(searchDevices(model)); setShowSuggestions(true); }}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="Type device model"
                  className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-card border border-border rounded-lg shadow-xl max-h-48 overflow-auto">
                  {suggestions.map((d, i) => (
                    <button key={i} onMouseDown={() => { setModel(d.name); setBrand(d.brand); setDeviceType(d.category); setShowSuggestions(false); setResult(null); }}
                      className="w-full text-left px-4 py-2 hover:bg-secondary/50 text-sm text-foreground">{d.name}</button>
                  ))}
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Repair Issue - Free text with suggestions */}
              <div className="relative">
                <label className="block text-sm font-medium text-foreground/80 mb-2">Repair Issue</label>
                <div className="relative">
                  <Wrench className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input value={issue} onChange={(e) => handleIssueChange(e.target.value)}
                    onFocus={() => { setIssueSuggestions(issue.trim() ? ISSUE_SUGGESTIONS_COST.filter(s => s.toLowerCase().includes(issue.toLowerCase())) : ISSUE_SUGGESTIONS_COST.slice(0, 6)); setShowIssueSuggestions(true); }}
                    onBlur={() => setTimeout(() => setShowIssueSuggestions(false), 200)}
                    placeholder="Describe the issue"
                    className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  {issue && (
                    <button onClick={() => { setIssue(""); setResult(null); }} className="absolute right-3 top-1/2 -translate-y-1/2">
                      <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                    </button>
                  )}
                </div>
                {showIssueSuggestions && issueSuggestions.length > 0 && (
                  <div className="absolute z-50 w-full mt-1 bg-card border border-border rounded-lg shadow-xl max-h-48 overflow-auto">
                    {issueSuggestions.map((s, i) => (
                      <button key={i} onMouseDown={() => { setIssue(s); setShowIssueSuggestions(false); setResult(null); }}
                        className="w-full text-left px-4 py-2 hover:bg-secondary/50 text-sm text-foreground">{s}</button>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Your Repair Quote ({currency.symbol})</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{currency.symbol}</span>
                  <input type="number" value={quote} onChange={(e) => { setQuote(e.target.value); setResult(null); }} placeholder="Enter amount"
                    className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>
              </div>
            </div>
            <button onClick={checkFairness} disabled={!deviceType || !issue || !quote}
              className="w-full py-3.5 rounded-lg font-semibold text-primary-foreground transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: "linear-gradient(135deg, hsl(174 100% 50%), hsl(145 100% 50%))" }}>
              Check Fairness
            </button>
          </div>

          {result && (
            <div className="mt-8 space-y-4 animate-fade-in">
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-foreground">Fairness Analysis</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    result.color === "fair" ? "bg-fair/20 text-fair" : result.color === "overpriced" ? "bg-overpriced/20 text-overpriced" : "bg-suspicious/20 text-suspicious"
                  }`}>
                    {result.color === "fair" ? <CheckCircle className="w-4 h-4 inline mr-1" /> : result.color === "overpriced" ? <TrendingUp className="w-4 h-4 inline mr-1" /> : <AlertCircle className="w-4 h-4 inline mr-1" />}
                    {result.fairness}
                  </span>
                </div>
                {/* Price slider */}
                <div className="relative mb-8">
                  <div className="flex justify-between text-xs text-muted-foreground mb-2">
                    <span>{format(Math.round(result.min * 0.6))}</span>
                    <span>Market Range: {format(result.min)}–{format(result.max)}</span>
                    <span>{format(Math.round(result.max * 1.4))}</span>
                  </div>
                  <div className="relative h-3 bg-secondary rounded-full overflow-hidden">
                    <div className="absolute h-full bg-suspicious/30 rounded-full" style={{ left: "0%", width: `${((result.min - result.min * 0.6) / (result.max * 1.4 - result.min * 0.6)) * 100}%` }} />
                    <div className="absolute h-full rounded-full" style={{ left: `${((result.min - result.min * 0.6) / (result.max * 1.4 - result.min * 0.6)) * 100}%`, width: `${((result.max - result.min) / (result.max * 1.4 - result.min * 0.6)) * 100}%`, background: "linear-gradient(90deg, hsl(145 100% 40%), hsl(174 100% 50%))" }} />
                    <div className="absolute h-full bg-overpriced/30 rounded-full" style={{ left: `${((result.max - result.min * 0.6) / (result.max * 1.4 - result.min * 0.6)) * 100}%`, width: `${((result.max * 0.4) / (result.max * 1.4 - result.min * 0.6)) * 100}%` }} />
                  </div>
                  <div className="absolute top-8" style={{ left: `${((quoteUSD - result.min * 0.6) / (result.max * 1.4 - result.min * 0.6)) * 100}%`, transform: "translateX(-50%)" }}>
                    <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-transparent" style={{ borderBottomColor: result.color === "fair" ? "hsl(145 100% 40%)" : result.color === "overpriced" ? "hsl(45 100% 50%)" : "hsl(0 84% 60%)" }} />
                    <span className="text-xs font-bold" style={{ color: result.color === "fair" ? "hsl(145 100% 40%)" : result.color === "overpriced" ? "hsl(45 100% 50%)" : "hsl(0 84% 60%)" }}>{currency.symbol}{parseFloat(quote) || 0}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="text-center"><p className="text-xs text-muted-foreground">Market Low</p><p className="text-lg font-bold text-foreground">{format(result.min)}</p></div>
                  <div className="text-center"><p className="text-xs text-muted-foreground">Average</p><p className="text-lg font-bold text-primary">{format(result.avg)}</p></div>
                  <div className="text-center"><p className="text-xs text-muted-foreground">Market High</p><p className="text-lg font-bold text-foreground">{format(result.max)}</p></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
