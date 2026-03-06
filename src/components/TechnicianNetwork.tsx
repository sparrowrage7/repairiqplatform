import { useState } from "react";
import { MapPin, Search, Star, Loader2, Navigation, Filter, ChevronDown } from "lucide-react";
import { REPAIR_SHOPS, getShopsByDistance, type RepairShop } from "@/data/repairShops";
import { useCurrency } from "@/contexts/CurrencyContext";

// Map shop price ranges (stored with local symbols) to USD ranges for conversion
const SHOP_USD_PRICES: Record<string, { min: number; max: number }> = {
  "1": { min: 50, max: 350 }, "2": { min: 40, max: 400 }, "3": { min: 60, max: 500 }, "4": { min: 45, max: 300 },
  "5": { min: 6, max: 60 }, "6": { min: 5, max: 96 }, "7": { min: 7, max: 72 },
  "8": { min: 43, max: 380 }, "9": { min: 54, max: 489 },
  "10": { min: 33, max: 267 }, "11": { min: 27, max: 233 },
  "12": { min: 38, max: 380 }, "13": { min: 44, max: 443 },
  "14": { min: 33, max: 263 }, "15": { min: 30, max: 250 },
};

export default function TechnicianNetwork() {
  const { format } = useCurrency();
  const [shops, setShops] = useState<(RepairShop & { distance: number })[]>([]);
  const [locationLabel, setLocationLabel] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [filterDevice, setFilterDevice] = useState("");
  const [filterRating, setFilterRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const GEOCODE_LOCATIONS: Record<string, { lat: number; lng: number; label: string }> = {
    "new york": { lat: 40.7128, lng: -74.006, label: "New York, USA" },
    "los angeles": { lat: 34.0522, lng: -118.2437, label: "Los Angeles, USA" },
    "chicago": { lat: 41.8781, lng: -87.6298, label: "Chicago, USA" },
    "san jose": { lat: 37.3382, lng: -121.8863, label: "San Jose, USA" },
    "kolkata": { lat: 22.5726, lng: 88.3639, label: "Kolkata, India" },
    "delhi": { lat: 28.6139, lng: 77.209, label: "Delhi, India" },
    "mumbai": { lat: 19.076, lng: 72.8777, label: "Mumbai, India" },
    "berlin": { lat: 52.52, lng: 13.405, label: "Berlin, Germany" },
    "munich": { lat: 48.1351, lng: 11.582, label: "Munich, Germany" },
    "tokyo": { lat: 35.6762, lng: 139.6503, label: "Tokyo, Japan" },
    "osaka": { lat: 34.6937, lng: 135.5023, label: "Osaka, Japan" },
    "london": { lat: 51.5074, lng: -0.1278, label: "London, UK" },
    "manchester": { lat: 53.4808, lng: -2.2426, label: "Manchester, UK" },
    "sydney": { lat: -33.8688, lng: 151.2093, label: "Sydney, Australia" },
    "melbourne": { lat: -37.8136, lng: 144.9631, label: "Melbourne, Australia" },
  };

  const getShopPriceRange = (shop: RepairShop) => {
    const usd = SHOP_USD_PRICES[shop.id];
    if (!usd) return shop.priceRange;
    return `${format(usd.min)}–${format(usd.max)}`;
  };

  const useMyLocation = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setShops(getShopsByDistance(pos.coords.latitude, pos.coords.longitude));
        setLocationLabel(`Lat ${pos.coords.latitude.toFixed(2)}, Lng ${pos.coords.longitude.toFixed(2)}`);
        setLoading(false);
      },
      () => {
        setShops(getShopsByDistance(40.7128, -74.006));
        setLocationLabel("New York, USA (default)");
        setLoading(false);
      }
    );
  };

  const searchLocation = () => {
    if (!searchInput.trim()) return;
    setLoading(true);
    const key = searchInput.toLowerCase().trim();
    const match = Object.entries(GEOCODE_LOCATIONS).find(([k]) => key.includes(k));
    setTimeout(() => {
      if (match) {
        setShops(getShopsByDistance(match[1].lat, match[1].lng));
        setLocationLabel(match[1].label);
      } else {
        setShops(getShopsByDistance(40.7128, -74.006));
        setLocationLabel(`"${searchInput}" (showing nearest results)`);
      }
      setLoading(false);
    }, 800);
  };

  const filtered = shops.filter(s => {
    if (filterDevice && !s.specialization.some(sp => sp.toLowerCase().includes(filterDevice.toLowerCase()))) return false;
    if (filterRating && s.rating < filterRating) return false;
    return true;
  });

  return (
    <section id="technicians" className="py-20 relative">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4"><span className="gradient-text">Trusted Repair Technician Network</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Find verified repair technicians near you, anywhere in the world.</p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-6 mb-8">
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={useMyLocation} className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium text-primary-foreground whitespace-nowrap"
                style={{ background: "linear-gradient(135deg, hsl(174 100% 50%), hsl(145 100% 50%))" }}>
                <Navigation className="w-4 h-4" /> Use My Location
              </button>
              <div className="flex-1 flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input value={searchInput} onChange={(e) => setSearchInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && searchLocation()}
                    placeholder="Search city, country, or ZIP..."
                    className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>
                <button onClick={searchLocation} className="px-4 py-3 bg-secondary hover:bg-secondary/80 rounded-lg text-foreground font-medium transition-colors">Search</button>
              </div>
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-1 mt-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Filter className="w-3.5 h-3.5" /> Filters <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
            {showFilters && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 animate-fade-in">
                <select value={filterDevice} onChange={(e) => setFilterDevice(e.target.value)}
                  className="px-3 py-2 bg-secondary/50 border border-border rounded-lg text-sm text-foreground appearance-none">
                  <option value="">All Device Types</option>
                  <option value="Smartphones">Smartphones</option>
                  <option value="Laptops">Laptops</option>
                  <option value="Tablets">Tablets</option>
                  <option value="Gaming">Gaming Consoles</option>
                </select>
                <select value={filterRating} onChange={(e) => setFilterRating(Number(e.target.value))}
                  className="px-3 py-2 bg-secondary/50 border border-border rounded-lg text-sm text-foreground appearance-none">
                  <option value={0}>Any Rating</option>
                  <option value={4}>4+ Stars</option>
                  <option value={4.5}>4.5+ Stars</option>
                  <option value={4.8}>4.8+ Stars</option>
                </select>
              </div>
            )}
          </div>

          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
              <span className="ml-2 text-muted-foreground">Finding repair technicians...</span>
            </div>
          )}

          {!loading && locationLabel && (
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm text-foreground">Showing trusted repair technicians near <strong className="text-primary">{locationLabel}</strong></span>
            </div>
          )}

          {!loading && filtered.length > 0 && (
            <div className="space-y-4">
              {filtered.map(shop => (
                <div key={shop.id} className="glass-card p-5 hover:border-primary/30 transition-all">
                  <div className="flex flex-col sm:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-foreground">{shop.name}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${shop.openStatus ? "bg-fair/20 text-fair" : "bg-destructive/20 text-destructive"}`}>
                          {shop.openStatus ? "Open" : "Closed"}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{shop.city}, {shop.country} • {shop.distance < 1 ? `${Math.round(shop.distance * 1000)}m` : `${Math.round(shop.distance)} km`} away</p>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {shop.specialization.map(s => <span key={s} className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-md">{s}</span>)}
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1 text-overpriced"><Star className="w-3.5 h-3.5 fill-current" /> {shop.rating} ({shop.reviewCount})</span>
                        <span className="text-muted-foreground">Success: {shop.successRate}%</span>
                        <span className="text-muted-foreground">{getShopPriceRange(shop)}</span>
                      </div>
                    </div>
                    <div className="flex sm:flex-col gap-2 sm:items-end">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{shop.successRate}%</div>
                        <div className="text-xs text-muted-foreground">Success Rate</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && !locationLabel && (
            <div className="text-center py-12">
              <MapPin className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">Use your location or search for a city to find nearby repair technicians.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
