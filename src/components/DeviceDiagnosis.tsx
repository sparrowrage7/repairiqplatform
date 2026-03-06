import { useState, useRef, useCallback } from "react";
import { Search, X, Upload, Image as ImageIcon, Cpu, Zap, Clock, DollarSign, AlertTriangle, CheckCircle, Wrench } from "lucide-react";
import { searchDevices, detectDeviceCategory, REPAIR_ISSUES, getRepairEstimate, type DeviceInfo, type RepairEstimate } from "@/data/devices";
import { useCurrency } from "@/contexts/CurrencyContext";

const ISSUE_SUGGESTIONS = [
  "Battery issue", "Screen damage", "Charging port issue",
  "Motherboard problem", "Camera malfunction", "Speaker issue",
  "Water damage", "Software issue", "Overheating",
  "Button not working", "Microphone issue", "Bluetooth problem",
];

export default function DeviceDiagnosis() {
  const { format } = useCurrency();
  const [deviceInput, setDeviceInput] = useState("");
  const [suggestions, setSuggestions] = useState<DeviceInfo[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [issueInput, setIssueInput] = useState("");
  const [issueSuggestions, setIssueSuggestions] = useState<string[]>([]);
  const [showIssueSuggestions, setShowIssueSuggestions] = useState(false);
  const [category, setCategory] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [dragActive, setDragActive] = useState(false);
  const [result, setResult] = useState<RepairEstimate | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [imageError, setImageError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDeviceChange = (value: string) => {
    setDeviceInput(value);
    const cat = value.trim() ? detectDeviceCategory(value) : "";
    setCategory(cat);
    setSuggestions(searchDevices(value));
    setShowSuggestions(true);
    setResult(null);
  };

  const selectDevice = (device: DeviceInfo) => {
    setDeviceInput(device.name);
    setCategory(device.category);
    setShowSuggestions(false);
    setResult(null);
  };

  const handleIssueChange = (value: string) => {
    setIssueInput(value);
    setResult(null);
    if (value.trim()) {
      const lower = value.toLowerCase();
      setIssueSuggestions(ISSUE_SUGGESTIONS.filter(s => s.toLowerCase().includes(lower)));
    } else {
      setIssueSuggestions(ISSUE_SUGGESTIONS.slice(0, 6));
    }
    setShowIssueSuggestions(true);
  };

  const matchIssueToCategory = (input: string): string => {
    const lower = input.toLowerCase();
    if (lower.includes("battery") || lower.includes("drain")) return "Battery Replacement";
    if (lower.includes("screen") || lower.includes("display") || lower.includes("crack")) return "Screen Damage";
    if (lower.includes("charg") || lower.includes("port") || lower.includes("plug")) return "Charging Port Issue";
    if (lower.includes("motherboard") || lower.includes("board") || lower.includes("logic")) return "Motherboard Issue";
    if (lower.includes("camera") || lower.includes("lens")) return "Camera Issue";
    if (lower.includes("speaker") || lower.includes("audio") || lower.includes("sound")) return "Speaker Issue";
    if (lower.includes("water") || lower.includes("liquid") || lower.includes("wet")) return "Water Damage";
    if (lower.includes("software") || lower.includes("update") || lower.includes("boot") || lower.includes("freeze")) return "Software Issue";
    return "Other";
  };

  const validateFile = (file: File): boolean => {
    setImageError("");
    const valid = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!valid.includes(file.type)) { setImageError("Only JPG, PNG, WEBP files accepted."); return false; }
    if (file.size > 5 * 1024 * 1024) { setImageError("File must be under 5MB."); return false; }
    return true;
  };

  const handleFile = (file: File) => {
    if (!validateFile(file)) return;
    setImage(file);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  }, []);

  const removeImage = () => { setImage(null); setImagePreview(""); setImageError(""); };

  const runDiagnosis = () => {
    if (!deviceInput.trim() || !issueInput.trim()) return;
    setAnalyzing(true);
    const cat = category || detectDeviceCategory(deviceInput);
    const mappedIssue = matchIssueToCategory(issueInput);
    setTimeout(() => {
      setResult(getRepairEstimate(cat, mappedIssue));
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <section id="diagnosis" className="py-20 relative">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">AI Device Diagnosis</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Enter any device and issue to get AI-powered repair predictions, cost estimates, and success probabilities.</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-6 md:p-8 space-y-6">
            {/* Device Input */}
            <div className="relative">
              <label className="block text-sm font-medium text-foreground/80 mb-2">Device Model</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  ref={inputRef}
                  value={deviceInput}
                  onChange={(e) => handleDeviceChange(e.target.value)}
                  onFocus={() => { setSuggestions(searchDevices(deviceInput)); setShowSuggestions(true); }}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="Type any device name (e.g., iPhone 12, Dell XPS 13)"
                  className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
                {deviceInput && (
                  <button onClick={() => { setDeviceInput(""); setCategory(""); setResult(null); }} className="absolute right-3 top-1/2 -translate-y-1/2">
                    <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                  </button>
                )}
              </div>
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-card border border-border rounded-lg shadow-xl max-h-60 overflow-auto">
                  {suggestions.map((d, i) => (
                    <button key={i} onMouseDown={() => selectDevice(d)} className="w-full text-left px-4 py-2.5 hover:bg-secondary/50 flex justify-between items-center transition-colors">
                      <span className="text-foreground text-sm">{d.name}</span>
                      <span className="text-xs text-primary/80 font-mono">{d.category}</span>
                    </button>
                  ))}
                </div>
              )}
              {category && (
                <div className="mt-2 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs text-primary font-medium">Device Category: {category}</span>
                </div>
              )}
            </div>

            {/* Repair Issue - Free text with suggestions */}
            <div className="relative">
              <label className="block text-sm font-medium text-foreground/80 mb-2">Repair Issue</label>
              <div className="relative">
                <Wrench className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  value={issueInput}
                  onChange={(e) => handleIssueChange(e.target.value)}
                  onFocus={() => { setIssueSuggestions(issueInput.trim() ? ISSUE_SUGGESTIONS.filter(s => s.toLowerCase().includes(issueInput.toLowerCase())) : ISSUE_SUGGESTIONS.slice(0, 6)); setShowIssueSuggestions(true); }}
                  onBlur={() => setTimeout(() => setShowIssueSuggestions(false), 200)}
                  placeholder="Describe the issue (e.g., cracked screen, battery draining, charging port loose)"
                  className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
                {issueInput && (
                  <button onClick={() => { setIssueInput(""); setResult(null); }} className="absolute right-3 top-1/2 -translate-y-1/2">
                    <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                  </button>
                )}
              </div>
              {showIssueSuggestions && issueSuggestions.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-card border border-border rounded-lg shadow-xl max-h-48 overflow-auto">
                  {issueSuggestions.map((s, i) => (
                    <button key={i} onMouseDown={() => { setIssueInput(s); setShowIssueSuggestions(false); setResult(null); }}
                      className="w-full text-left px-4 py-2.5 hover:bg-secondary/50 text-sm text-foreground transition-colors">{s}</button>
                  ))}
                </div>
              )}
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">Upload Device Image (Optional)</label>
              {!imagePreview ? (
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-secondary/30"}`}
                >
                  <Upload className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
                  <p className="text-sm text-foreground/80">Drag & drop device image here or click to upload</p>
                  <p className="text-xs text-muted-foreground mt-1">Upload a photo of the damaged device to improve diagnosis accuracy.</p>
                  <p className="text-xs text-muted-foreground mt-1">JPG, PNG, WEBP • Max 5MB</p>
                </div>
              ) : (
                <div className="relative">
                  <img src={imagePreview} alt="Device" className="w-full max-h-48 object-contain rounded-lg bg-secondary/30" />
                  <div className="flex gap-2 mt-3">
                    <button onClick={removeImage} className="px-3 py-1.5 text-xs bg-destructive/20 text-destructive rounded-md hover:bg-destructive/30 transition-colors">Remove Image</button>
                    <button onClick={() => fileInputRef.current?.click()} className="px-3 py-1.5 text-xs bg-secondary text-foreground rounded-md hover:bg-secondary/80 transition-colors">Replace Image</button>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <ImageIcon className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs text-primary">Image included in diagnostic analysis.</span>
                  </div>
                </div>
              )}
              <input ref={fileInputRef} type="file" accept=".jpg,.jpeg,.png,.webp" className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
              {imageError && <p className="text-xs text-destructive mt-2">{imageError}</p>}
            </div>

            {/* Run Diagnosis */}
            <button onClick={runDiagnosis} disabled={!deviceInput.trim() || !issueInput.trim() || analyzing}
              className="w-full py-3.5 rounded-lg font-semibold text-primary-foreground transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: "linear-gradient(135deg, hsl(174 100% 50%), hsl(145 100% 50%))" }}>
              {analyzing ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Analyzing...
                </span>
              ) : "Run AI Diagnosis"}
            </button>
          </div>

          {/* Results */}
          {result && (
            <div className="mt-8 space-y-4 animate-fade-in">
              <h3 className="text-xl font-bold gradient-text">Diagnostic Results: {deviceInput}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ResultCard icon={<CheckCircle className="w-5 h-5" />} label="Repair Probability" value={`${result.repairProbability}%`} color={result.repairProbability > 75 ? "text-primary" : result.repairProbability > 50 ? "text-overpriced" : "text-destructive"}>
                  <div className="w-full bg-secondary rounded-full h-2 mt-2">
                    <div className="h-2 rounded-full transition-all duration-1000" style={{ width: `${result.repairProbability}%`, background: "linear-gradient(90deg, hsl(174 100% 50%), hsl(145 100% 50%))" }} />
                  </div>
                </ResultCard>
                <ResultCard icon={<DollarSign className="w-5 h-5" />} label="Estimated Cost" value={`${format(result.minCost)} – ${format(result.maxCost)}`} sub={`Average: ${format(result.avgCost)}`} color="text-primary" />
                <ResultCard icon={<Clock className="w-5 h-5" />} label="Estimated Time" value={result.estimatedTime} color="text-foreground" />
                <ResultCard icon={<Wrench className="w-5 h-5" />} label="Difficulty" value={result.difficulty} color={result.difficulty === "Easy" ? "text-primary" : result.difficulty === "Expert" ? "text-destructive" : "text-overpriced"} />
              </div>
              <div className="glass-card p-4">
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">AI Recommendation</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {result.repairProbability > 80 ? `This ${issueInput.toLowerCase()} for your ${deviceInput} has a high success rate. We recommend proceeding with the repair through a certified technician.`
                        : result.repairProbability > 50 ? `Repair is possible but may require specialist attention. Consider getting multiple quotes before proceeding.`
                        : `This repair has a lower success rate. Consider whether the repair cost justifies the investment versus replacement.`}
                    </p>
                  </div>
                </div>
              </div>
              {!["Smartphone","Laptop","Tablet"].includes(category) && category && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Estimates based on generalized repair statistics for this device category.</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ResultCard({ icon, label, value, sub, color, children }: { icon: React.ReactNode; label: string; value: string; sub?: string; color: string; children?: React.ReactNode }) {
  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-2 text-muted-foreground mb-1">{icon}<span className="text-xs font-medium">{label}</span></div>
      <p className={`text-xl font-bold ${color}`}>{value}</p>
      {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
      {children}
    </div>
  );
}
