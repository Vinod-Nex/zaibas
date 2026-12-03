export interface FoodItem {
  id: string;
  titleLt: string;
  titleEn: string;
  vendor: string;
  city: 'Vilnius' | 'Kaunas' | 'Klaipėda';
  address: string;
  category: 'bakery' | 'meals' | 'grocery' | 'vegan';
  originalPrice: number;
  currentPrice: number;
  discountPercent: number;
  initialDiscount: number;
  finalDiscount: number;
  quantityLeft: number;
  expiresInMinutes: number;
  pickupWindow: string;
  image: string;
  coords: { lat: number; lng: number };
  tags: string[];
}

export interface WasteContainer {
  id: string;
  name: string;
  district: string;
  address: string;
  type: 'organic' | 'packaging' | 'residual' | 'glass';
  fillPercentage: number;
  temperatureC: number;
  batteryPercentage: number;
  methanePpm: number;
  lastUpdated: string;
  coords: { lat: number; lng: number };
}

export const MOCK_FOOD_ITEMS: FoodItem[] = [
  {
    id: "fb-01",
    titleLt: "Rytinių sviestinių kruasanų ir bandelių rinkinys",
    titleEn: "Morning Artisan Croissants & Pastries Box",
    vendor: "Senamiesčio Kepyklėlė",
    city: "Vilnius",
    address: "Pilies g. 14, Senamiestis",
    category: "bakery",
    originalPrice: 14.50,
    currentPrice: 4.35,
    discountPercent: 70,
    initialDiscount: 35,
    finalDiscount: 70,
    quantityLeft: 4,
    expiresInMinutes: 42,
    pickupWindow: "18:00 - 19:30",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
    coords: { lat: 54.6833, lng: 25.2891 },
    tags: ["Šviežia", "Ekologiška", "Paskutinis šansas"]
  },
  {
    id: "fb-02",
    titleLt: "Tradicinis Karališkas Cepelinų & Šaltibarščių rinkinys",
    titleEn: "Traditional Zeppelins & Cold Beetroot Soup Set",
    vendor: "Bernelių Užeiga",
    city: "Kaunas",
    address: "K. Donelaičio g. 11, Kaunas",
    category: "meals",
    originalPrice: 16.80,
    currentPrice: 6.72,
    discountPercent: 60,
    initialDiscount: 40,
    finalDiscount: 60,
    quantityLeft: 3,
    expiresInMinutes: 75,
    pickupWindow: "17:30 - 19:00",
    image: "https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&w=600&q=80",
    coords: { lat: 54.8985, lng: 23.9036 },
    tags: ["Lietuviška", "Karštas maistas"]
  },
  {
    id: "fb-03",
    titleLt: "Egzotinių vaisių ir šviežių daržovių krepšelis (3.5 kg)",
    titleEn: "Seasonal Organic Fruit & Veggie Rescue Crate (3.5 kg)",
    vendor: "Rimi Hyper Gedimino",
    city: "Vilnius",
    address: "Gedimino pr. 9, Vilnius",
    category: "grocery",
    originalPrice: 19.90,
    currentPrice: 7.96,
    discountPercent: 60,
    initialDiscount: 30,
    finalDiscount: 65,
    quantityLeft: 6,
    expiresInMinutes: 110,
    pickupWindow: "19:00 - 21:00",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80",
    coords: { lat: 54.6872, lng: 25.2797 },
    tags: ["Vitaminai", "Zero Waste", "Vegetariška"]
  },
  {
    id: "fb-04",
    titleLt: "Šviežių lašišų ir tuno suši rinkinys (24 vnt.)",
    titleEn: "Fresh Salmon & Tuna Nigiri Box (24 pcs)",
    vendor: "Sushi Express Šnipiškės",
    city: "Vilnius",
    address: "Konstitucijos pr. 20, Vilnius",
    category: "meals",
    originalPrice: 28.00,
    currentPrice: 9.80,
    discountPercent: 65,
    initialDiscount: 35,
    finalDiscount: 70,
    quantityLeft: 2,
    expiresInMinutes: 34,
    pickupWindow: "20:00 - 21:30",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
    coords: { lat: 54.6965, lng: 25.2778 },
    tags: ["Šaltai laikyta", "Gurmaniška"]
  },
  {
    id: "fb-05",
    titleLt: "Supermaisto Bowl ir Šviežios Vegan Salotos",
    titleEn: "Superfood Quinoa & Roasted Veggie Buddha Bowl",
    vendor: "RoseHip Vegan Bistro",
    city: "Vilnius",
    address: "B. Radvilaitės g. 7, Vilnius",
    category: "vegan",
    originalPrice: 12.50,
    currentPrice: 5.00,
    discountPercent: 60,
    initialDiscount: 30,
    finalDiscount: 60,
    quantityLeft: 5,
    expiresInMinutes: 95,
    pickupWindow: "18:30 - 20:00",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
    coords: { lat: 54.6851, lng: 25.2925 },
    tags: ["100% Vegan", "Be glitimo"]
  },
  {
    id: "fb-06",
    titleLt: "Rūkytos Baltijos žuvies delikatesų rinkinys",
    titleEn: "Smoked Baltic Fish & Seafood Delicacies",
    vendor: "Klaipėdos Žuvinė",
    city: "Klaipėda",
    address: "Turgaus a. 8, Klaipėda",
    category: "meals",
    originalPrice: 22.00,
    currentPrice: 8.80,
    discountPercent: 60,
    initialDiscount: 40,
    finalDiscount: 60,
    quantityLeft: 3,
    expiresInMinutes: 85,
    pickupWindow: "18:00 - 20:30",
    image: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=600&q=80",
    coords: { lat: 55.7093, lng: 21.1342 },
    tags: ["Pajūrio tradicijos", "Baltija"]
  }
];

export const MOCK_IOT_CONTAINERS: WasteContainer[] = [
  {
    id: "IOT-VNO-101",
    name: "Gedimino pr. Organinės atliekos #1",
    district: "Senamiestis",
    address: "Gedimino pr. 12, Vilnius",
    type: "organic",
    fillPercentage: 92,
    temperatureC: 18.4,
    batteryPercentage: 94,
    methanePpm: 24,
    lastUpdated: "Prieš 3 min.",
    coords: { lat: 54.6872, lng: 25.2815 }
  },
  {
    id: "IOT-VNO-102",
    name: "Pilies g. Maisto pakuočių surinkimas",
    district: "Senamiestis",
    address: "Pilies g. 22, Vilnius",
    type: "packaging",
    fillPercentage: 86,
    temperatureC: 15.1,
    batteryPercentage: 89,
    methanePpm: 8,
    lastUpdated: "Prieš 1 min.",
    coords: { lat: 54.6828, lng: 25.2898 }
  },
  {
    id: "IOT-VNO-103",
    name: "Konstitucijos pr. Verslo centro maisto atliekos",
    district: "Šnipiškės",
    address: "Konstitucijos pr. 7, Vilnius",
    type: "organic",
    fillPercentage: 44,
    temperatureC: 12.3,
    batteryPercentage: 97,
    methanePpm: 4,
    lastUpdated: "Prieš 7 min.",
    coords: { lat: 54.6971, lng: 25.2764 }
  },
  {
    id: "IOT-VNO-104",
    name: "Vokiečių g. Restoranų alėjos konteineris",
    district: "Senamiestis",
    address: "Vokiečių g. 18, Vilnius",
    type: "residual",
    fillPercentage: 78,
    temperatureC: 16.8,
    batteryPercentage: 73,
    methanePpm: 14,
    lastUpdated: "Prieš 4 min.",
    coords: { lat: 54.6789, lng: 25.2851 }
  },
  {
    id: "IOT-KAU-201",
    name: "Laisvės alėjos maisto atliekų taškas",
    district: "Centras",
    address: "Laisvės al. 45, Kaunas",
    type: "organic",
    fillPercentage: 89,
    temperatureC: 17.0,
    batteryPercentage: 82,
    methanePpm: 19,
    lastUpdated: "Prieš 2 min.",
    coords: { lat: 54.8978, lng: 23.9142 }
  }
];
