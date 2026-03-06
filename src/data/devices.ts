export interface DeviceInfo {
  name: string;
  category: "Smartphone" | "Laptop" | "Tablet" | "Smartwatch" | "Headphones" | "Gaming Console" | "Generic Electronic Device";
  brand: string;
}

export const DEVICE_DATABASE: DeviceInfo[] = [
  // iPhones
  { name: "iPhone 15 Pro Max", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 15 Pro", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 15", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 14 Pro Max", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 14 Pro", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 14", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 13 Pro Max", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 13", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 12 Pro", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 12", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 11", category: "Smartphone", brand: "Apple" },
  { name: "iPhone SE", category: "Smartphone", brand: "Apple" },
  // Samsung
  { name: "Samsung Galaxy S24 Ultra", category: "Smartphone", brand: "Samsung" },
  { name: "Samsung Galaxy S24", category: "Smartphone", brand: "Samsung" },
  { name: "Samsung Galaxy S23 Ultra", category: "Smartphone", brand: "Samsung" },
  { name: "Samsung Galaxy S23", category: "Smartphone", brand: "Samsung" },
  { name: "Samsung Galaxy S22", category: "Smartphone", brand: "Samsung" },
  { name: "Samsung Galaxy S21", category: "Smartphone", brand: "Samsung" },
  { name: "Samsung Galaxy A54", category: "Smartphone", brand: "Samsung" },
  { name: "Samsung Galaxy Z Fold 5", category: "Smartphone", brand: "Samsung" },
  { name: "Samsung Galaxy Z Flip 5", category: "Smartphone", brand: "Samsung" },
  // Other phones
  { name: "Google Pixel 8 Pro", category: "Smartphone", brand: "Google" },
  { name: "Google Pixel 8", category: "Smartphone", brand: "Google" },
  { name: "Google Pixel 7", category: "Smartphone", brand: "Google" },
  { name: "OnePlus 12", category: "Smartphone", brand: "OnePlus" },
  { name: "OnePlus 11", category: "Smartphone", brand: "OnePlus" },
  { name: "Xiaomi 14 Pro", category: "Smartphone", brand: "Xiaomi" },
  { name: "Xiaomi 13", category: "Smartphone", brand: "Xiaomi" },
  // MacBooks
  { name: "MacBook Pro 16 M3", category: "Laptop", brand: "Apple" },
  { name: "MacBook Pro 14 M3", category: "Laptop", brand: "Apple" },
  { name: "MacBook Air M2", category: "Laptop", brand: "Apple" },
  { name: "MacBook Air M1", category: "Laptop", brand: "Apple" },
  // Windows Laptops
  { name: "Dell XPS 15", category: "Laptop", brand: "Dell" },
  { name: "Dell XPS 13", category: "Laptop", brand: "Dell" },
  { name: "Dell Inspiron 15", category: "Laptop", brand: "Dell" },
  { name: "HP Spectre x360", category: "Laptop", brand: "HP" },
  { name: "HP Pavilion Laptop", category: "Laptop", brand: "HP" },
  { name: "HP Envy 13", category: "Laptop", brand: "HP" },
  { name: "Lenovo ThinkPad X1 Carbon", category: "Laptop", brand: "Lenovo" },
  { name: "Lenovo IdeaPad 5", category: "Laptop", brand: "Lenovo" },
  { name: "Lenovo Yoga 9i", category: "Laptop", brand: "Lenovo" },
  { name: "ASUS ZenBook 14", category: "Laptop", brand: "ASUS" },
  { name: "ASUS ROG Zephyrus G14", category: "Laptop", brand: "ASUS" },
  { name: "Acer Swift 3", category: "Laptop", brand: "Acer" },
  { name: "Microsoft Surface Laptop 5", category: "Laptop", brand: "Microsoft" },
  { name: "Microsoft Surface Pro 9", category: "Tablet", brand: "Microsoft" },
  // Tablets
  { name: "iPad Pro 12.9", category: "Tablet", brand: "Apple" },
  { name: "iPad Pro 11", category: "Tablet", brand: "Apple" },
  { name: "iPad Air M1", category: "Tablet", brand: "Apple" },
  { name: "iPad 10th Gen", category: "Tablet", brand: "Apple" },
  { name: "iPad Mini 6", category: "Tablet", brand: "Apple" },
  { name: "Samsung Galaxy Tab S9", category: "Tablet", brand: "Samsung" },
  { name: "Samsung Galaxy Tab S8", category: "Tablet", brand: "Samsung" },
  { name: "Samsung Galaxy Tab A8", category: "Tablet", brand: "Samsung" },
];

const BRAND_CATEGORY_MAP: Record<string, DeviceInfo["category"]> = {
  iphone: "Smartphone", samsung: "Smartphone", galaxy: "Smartphone", oneplus: "Smartphone",
  pixel: "Smartphone", xiaomi: "Smartphone", huawei: "Smartphone", oppo: "Smartphone",
  vivo: "Smartphone", realme: "Smartphone", motorola: "Smartphone", nokia: "Smartphone",
  macbook: "Laptop", dell: "Laptop", hp: "Laptop", lenovo: "Laptop",
  asus: "Laptop", acer: "Laptop", thinkpad: "Laptop", surface: "Laptop",
  "xps": "Laptop", pavilion: "Laptop", spectre: "Laptop", zenbook: "Laptop",
  ideapad: "Laptop", yoga: "Laptop", rog: "Laptop", swift: "Laptop",
  inspiron: "Laptop", envy: "Laptop",
  ipad: "Tablet", "galaxy tab": "Tablet", "tab s": "Tablet", "tab a": "Tablet",
};

export function detectDeviceCategory(input: string): DeviceInfo["category"] {
  const lower = input.toLowerCase();
  for (const [keyword, category] of Object.entries(BRAND_CATEGORY_MAP)) {
    if (lower.includes(keyword)) return category;
  }
  return "Generic Electronic Device";
}

export function searchDevices(query: string): DeviceInfo[] {
  if (!query.trim()) return DEVICE_DATABASE.slice(0, 8);
  const lower = query.toLowerCase();
  return DEVICE_DATABASE.filter(d => d.name.toLowerCase().includes(lower)).slice(0, 10);
}

export const REPAIR_ISSUES = [
  "Battery Replacement", "Screen Damage", "Charging Port Issue",
  "Motherboard Issue", "Camera Issue", "Speaker Issue",
  "Water Damage", "Software Issue", "Other"
];

export interface RepairEstimate {
  minCost: number;
  maxCost: number;
  avgCost: number;
  repairProbability: number;
  estimatedTime: string;
  difficulty: "Easy" | "Moderate" | "Hard" | "Expert";
}

const REPAIR_COSTS: Record<string, Record<string, { min: number; max: number; prob: number; time: string; diff: RepairEstimate["difficulty"] }>> = {
  Smartphone: {
    "Battery Replacement": { min: 40, max: 120, prob: 92, time: "1-2 hours", diff: "Easy" },
    "Screen Damage": { min: 80, max: 300, prob: 85, time: "1-3 hours", diff: "Moderate" },
    "Charging Port Issue": { min: 50, max: 150, prob: 88, time: "1-2 hours", diff: "Moderate" },
    "Motherboard Issue": { min: 200, max: 600, prob: 45, time: "2-5 days", diff: "Expert" },
    "Camera Issue": { min: 60, max: 200, prob: 80, time: "1-3 hours", diff: "Moderate" },
    "Speaker Issue": { min: 40, max: 100, prob: 90, time: "1 hour", diff: "Easy" },
    "Water Damage": { min: 100, max: 400, prob: 55, time: "1-3 days", diff: "Hard" },
    "Software Issue": { min: 30, max: 80, prob: 95, time: "30-60 min", diff: "Easy" },
    "Other": { min: 50, max: 250, prob: 70, time: "1-3 hours", diff: "Moderate" },
  },
  Laptop: {
    "Battery Replacement": { min: 80, max: 250, prob: 90, time: "1-2 hours", diff: "Moderate" },
    "Screen Damage": { min: 150, max: 400, prob: 82, time: "2-4 hours", diff: "Moderate" },
    "Charging Port Issue": { min: 70, max: 200, prob: 85, time: "1-3 hours", diff: "Moderate" },
    "Motherboard Issue": { min: 250, max: 700, prob: 40, time: "3-7 days", diff: "Expert" },
    "Camera Issue": { min: 50, max: 150, prob: 85, time: "1-2 hours", diff: "Moderate" },
    "Speaker Issue": { min: 50, max: 120, prob: 88, time: "1-2 hours", diff: "Moderate" },
    "Water Damage": { min: 150, max: 500, prob: 50, time: "2-5 days", diff: "Hard" },
    "Software Issue": { min: 40, max: 100, prob: 95, time: "30-60 min", diff: "Easy" },
    "Other": { min: 60, max: 300, prob: 65, time: "1-3 hours", diff: "Moderate" },
  },
  Tablet: {
    "Battery Replacement": { min: 60, max: 180, prob: 88, time: "1-3 hours", diff: "Moderate" },
    "Screen Damage": { min: 100, max: 350, prob: 80, time: "2-4 hours", diff: "Moderate" },
    "Charging Port Issue": { min: 50, max: 150, prob: 86, time: "1-2 hours", diff: "Moderate" },
    "Motherboard Issue": { min: 200, max: 600, prob: 42, time: "3-7 days", diff: "Expert" },
    "Camera Issue": { min: 50, max: 150, prob: 82, time: "1-2 hours", diff: "Moderate" },
    "Speaker Issue": { min: 40, max: 100, prob: 90, time: "1 hour", diff: "Easy" },
    "Water Damage": { min: 120, max: 400, prob: 50, time: "2-5 days", diff: "Hard" },
    "Software Issue": { min: 30, max: 80, prob: 95, time: "30-60 min", diff: "Easy" },
    "Other": { min: 50, max: 250, prob: 68, time: "1-3 hours", diff: "Moderate" },
  },
};

export function getRepairEstimate(category: string, issue: string): RepairEstimate {
  const cat = ["Smartphone", "Laptop", "Tablet"].includes(category) ? category : "Smartphone";
  const data = REPAIR_COSTS[cat]?.[issue] || REPAIR_COSTS[cat]["Other"];
  return {
    minCost: data.min,
    maxCost: data.max,
    avgCost: Math.round((data.min + data.max) / 2),
    repairProbability: data.prob,
    estimatedTime: data.time,
    difficulty: data.diff,
  };
}
