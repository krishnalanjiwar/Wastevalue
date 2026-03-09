export interface WasteItem {
  id: string;
  type: string;
  category: string;
  quantity: number;
  unit: string;
  producer: string;
  location: string;
  matchScore: number;
  carbonSavings: number;
  status: 'available' | 'matched' | 'in-transit' | 'processed';
  createdAt: string;
}

export interface Transaction {
  id: string;
  wasteType: string;
  producer: string;
  consumer: string;
  quantity: number;
  unit: string;
  carbonSaved: number;
  costSaved: number;
  status: 'pending' | 'verified' | 'completed';
  blockchainHash?: string;
  date: string;
}

export interface Industry {
  id: string;
  name: string;
  type: 'producer' | 'consumer';
  location: string;
  wasteTypes: string[];
  totalTransactions: number;
  carbonCredits: number;
  esgScore: number;
}

export const wasteCategories = [
  { name: 'Metal Scraps', icon: '🔩', color: 'hsl(200, 20%, 50%)' },
  { name: 'Plastic Waste', icon: '♻️', color: 'hsl(38, 92%, 50%)' },
  { name: 'Chemical Byproducts', icon: '⚗️', color: 'hsl(280, 60%, 50%)' },
  { name: 'Organic Waste', icon: '🌱', color: 'hsl(120, 60%, 40%)' },
  { name: 'Electronic Waste', icon: '💻', color: 'hsl(200, 80%, 50%)' },
  { name: 'Textile Waste', icon: '🧵', color: 'hsl(340, 60%, 50%)' },
];

export const mockWasteItems: WasteItem[] = [
  {
    id: 'W001',
    type: 'Steel Shavings',
    category: 'Metal Scraps',
    quantity: 2500,
    unit: 'kg',
    producer: 'AutoTech Manufacturing',
    location: 'Detroit, MI',
    matchScore: 94,
    carbonSavings: 1250,
    status: 'available',
    createdAt: '2024-01-15',
  },
  {
    id: 'W002',
    type: 'PET Plastic Pellets',
    category: 'Plastic Waste',
    quantity: 800,
    unit: 'kg',
    producer: 'PackageCo Industries',
    location: 'Chicago, IL',
    matchScore: 87,
    carbonSavings: 640,
    status: 'matched',
    createdAt: '2024-01-14',
  },
  {
    id: 'W003',
    type: 'Copper Wire Remnants',
    category: 'Metal Scraps',
    quantity: 150,
    unit: 'kg',
    producer: 'ElectroWire Corp',
    location: 'Cleveland, OH',
    matchScore: 91,
    carbonSavings: 450,
    status: 'available',
    createdAt: '2024-01-13',
  },
  {
    id: 'W004',
    type: 'Sawdust & Wood Chips',
    category: 'Organic Waste',
    quantity: 5000,
    unit: 'kg',
    producer: 'Timber Works LLC',
    location: 'Portland, OR',
    matchScore: 78,
    carbonSavings: 800,
    status: 'in-transit',
    createdAt: '2024-01-12',
  },
  {
    id: 'W005',
    type: 'Circuit Board Components',
    category: 'Electronic Waste',
    quantity: 320,
    unit: 'kg',
    producer: 'TechCycle Solutions',
    location: 'San Jose, CA',
    matchScore: 96,
    carbonSavings: 1800,
    status: 'available',
    createdAt: '2024-01-11',
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: 'TX001',
    wasteType: 'Steel Shavings',
    producer: 'AutoTech Manufacturing',
    consumer: 'ReSteel Industries',
    quantity: 1500,
    unit: 'kg',
    carbonSaved: 750,
    costSaved: 4500,
    status: 'completed',
    blockchainHash: '0x8f7d3b2a1c9e4f6d...',
    date: '2024-01-10',
  },
  {
    id: 'TX002',
    wasteType: 'PET Plastic',
    producer: 'PackageCo Industries',
    consumer: 'GreenPlast Recyclers',
    quantity: 600,
    unit: 'kg',
    carbonSaved: 480,
    costSaved: 1800,
    status: 'verified',
    blockchainHash: '0x2c4a6e8b0d1f3c5a...',
    date: '2024-01-09',
  },
  {
    id: 'TX003',
    wasteType: 'Copper Wire',
    producer: 'ElectroWire Corp',
    consumer: 'MetalMasters Inc',
    quantity: 100,
    unit: 'kg',
    carbonSaved: 300,
    costSaved: 2500,
    status: 'pending',
    date: '2024-01-08',
  },
];

export const impactMetrics = {
  totalWasteDiverted: 45280,
  carbonSaved: 28500,
  costSavings: 156000,
  activeMatches: 127,
  esgScore: 87,
  landfillDiversionRate: 78,
};

export const monthlyData = [
  { month: 'Jul', wasteDiverted: 3200, carbonSaved: 1800, matches: 15 },
  { month: 'Aug', wasteDiverted: 4100, carbonSaved: 2400, matches: 22 },
  { month: 'Sep', wasteDiverted: 3800, carbonSaved: 2100, matches: 18 },
  { month: 'Oct', wasteDiverted: 5200, carbonSaved: 3200, matches: 28 },
  { month: 'Nov', wasteDiverted: 6100, carbonSaved: 3800, matches: 35 },
  { month: 'Dec', wasteDiverted: 7500, carbonSaved: 4600, matches: 42 },
];

export const wasteByCategory = [
  { name: 'Metal Scraps', value: 35, color: 'hsl(173, 58%, 35%)' },
  { name: 'Plastic Waste', value: 25, color: 'hsl(160, 60%, 45%)' },
  { name: 'Electronic Waste', value: 18, color: 'hsl(200, 80%, 50%)' },
  { name: 'Organic Waste', value: 12, color: 'hsl(120, 60%, 40%)' },
  { name: 'Chemical', value: 7, color: 'hsl(38, 92%, 50%)' },
  { name: 'Other', value: 3, color: 'hsl(200, 15%, 60%)' },
];
