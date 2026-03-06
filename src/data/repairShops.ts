export interface RepairShop {
  id: string;
  name: string;
  lat: number;
  lng: number;
  city: string;
  country: string;
  specialization: string[];
  rating: number;
  successRate: number;
  priceRange: string;
  openStatus: boolean;
  phone: string;
  reviewCount: number;
}

export const REPAIR_SHOPS: RepairShop[] = [
  // USA
  { id: "1", name: "TechFix Pro NYC", lat: 40.7128, lng: -74.006, city: "New York", country: "USA", specialization: ["Smartphones", "Tablets"], rating: 4.8, successRate: 96, priceRange: "$50–$350", openStatus: true, phone: "+1-212-555-0101", reviewCount: 342 },
  { id: "2", name: "iRepair Masters", lat: 34.0522, lng: -118.2437, city: "Los Angeles", country: "USA", specialization: ["Smartphones", "Laptops"], rating: 4.6, successRate: 93, priceRange: "$40–$400", openStatus: true, phone: "+1-310-555-0202", reviewCount: 218 },
  { id: "3", name: "Silicon Valley Repair Hub", lat: 37.3382, lng: -121.8863, city: "San Jose", country: "USA", specialization: ["Laptops", "Smartphones", "Tablets"], rating: 4.9, successRate: 97, priceRange: "$60–$500", openStatus: false, phone: "+1-408-555-0303", reviewCount: 567 },
  { id: "4", name: "Chicago Device Clinic", lat: 41.8781, lng: -87.6298, city: "Chicago", country: "USA", specialization: ["Smartphones", "Gaming Consoles"], rating: 4.5, successRate: 91, priceRange: "$45–$300", openStatus: true, phone: "+1-312-555-0404", reviewCount: 189 },
  // India
  { id: "5", name: "MobileGuru Repair Center", lat: 22.5726, lng: 88.3639, city: "Kolkata", country: "India", specialization: ["Smartphones", "Tablets"], rating: 4.4, successRate: 89, priceRange: "₹500–₹5000", openStatus: true, phone: "+91-33-5550505", reviewCount: 432 },
  { id: "6", name: "DeviceCare Delhi", lat: 28.6139, lng: 77.209, city: "Delhi", country: "India", specialization: ["Smartphones", "Laptops", "Tablets"], rating: 4.7, successRate: 94, priceRange: "₹400–₹8000", openStatus: true, phone: "+91-11-5550606", reviewCount: 612 },
  { id: "7", name: "TechSeva Mumbai", lat: 19.076, lng: 72.8777, city: "Mumbai", country: "India", specialization: ["Smartphones", "Laptops"], rating: 4.3, successRate: 88, priceRange: "₹600–₹6000", openStatus: false, phone: "+91-22-5550707", reviewCount: 287 },
  // Germany
  { id: "8", name: "Handy Reparatur Berlin", lat: 52.52, lng: 13.405, city: "Berlin", country: "Germany", specialization: ["Smartphones", "Tablets"], rating: 4.6, successRate: 92, priceRange: "€40–€350", openStatus: true, phone: "+49-30-5550808", reviewCount: 198 },
  { id: "9", name: "TechWerkstatt München", lat: 48.1351, lng: 11.582, city: "Munich", country: "Germany", specialization: ["Laptops", "Smartphones"], rating: 4.8, successRate: 95, priceRange: "€50–€450", openStatus: true, phone: "+49-89-5550909", reviewCount: 321 },
  // Japan
  { id: "10", name: "Tokyo Device Lab", lat: 35.6762, lng: 139.6503, city: "Tokyo", country: "Japan", specialization: ["Smartphones", "Laptops", "Gaming Consoles"], rating: 4.9, successRate: 98, priceRange: "¥5000–¥40000", openStatus: true, phone: "+81-3-5551010", reviewCount: 891 },
  { id: "11", name: "Osaka Repair Station", lat: 34.6937, lng: 135.5023, city: "Osaka", country: "Japan", specialization: ["Smartphones", "Tablets"], rating: 4.7, successRate: 94, priceRange: "¥4000–¥35000", openStatus: false, phone: "+81-6-5551111", reviewCount: 456 },
  // UK
  { id: "12", name: "London Phone Fix", lat: 51.5074, lng: -0.1278, city: "London", country: "UK", specialization: ["Smartphones", "Tablets"], rating: 4.5, successRate: 91, priceRange: "£30–£300", openStatus: true, phone: "+44-20-5551212", reviewCount: 267 },
  { id: "13", name: "Manchester Tech Repair", lat: 53.4808, lng: -2.2426, city: "Manchester", country: "UK", specialization: ["Laptops", "Smartphones"], rating: 4.4, successRate: 89, priceRange: "£35–£350", openStatus: true, phone: "+44-161-5551313", reviewCount: 178 },
  // Australia
  { id: "14", name: "Sydney Device Hospital", lat: -33.8688, lng: 151.2093, city: "Sydney", country: "Australia", specialization: ["Smartphones", "Laptops", "Tablets"], rating: 4.7, successRate: 93, priceRange: "A$50–A$400", openStatus: true, phone: "+61-2-5551414", reviewCount: 345 },
  { id: "15", name: "Melbourne Repair Co", lat: -37.8136, lng: 144.9631, city: "Melbourne", country: "Australia", specialization: ["Smartphones", "Gaming Consoles"], rating: 4.6, successRate: 92, priceRange: "A$45–A$380", openStatus: false, phone: "+61-3-5551515", reviewCount: 234 },
];

export function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function getShopsByDistance(userLat: number, userLng: number): (RepairShop & { distance: number })[] {
  return REPAIR_SHOPS
    .map(shop => ({ ...shop, distance: haversineDistance(userLat, userLng, shop.lat, shop.lng) }))
    .sort((a, b) => a.distance - b.distance);
}
