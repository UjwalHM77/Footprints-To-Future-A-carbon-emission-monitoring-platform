export interface Vehicle {
  id: string;
  licensePlate: string;
  make: string;
  model: string;
  year: number;
  fuelType: 'petrol' | 'diesel' | 'electric' | 'hybrid';
  ownerId: string;
  currentEmission: number;
  totalEmissions: number;
  lastUpdated: Date;
}

export interface EmissionReading {
  id: string;
  vehicleId: string;
  timestamp: Date;
  co2Amount: number; // in kg
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  speed: number;
  fuelConsumption: number;
  distance: number;
}

export interface CarbonTransaction {
  id: string;
  vehicleId: string;
  ownerId: string;
  emissionAmount: number; // kg CO2
  carbonPrice: number; // price per kg
  totalAmount: number; // total payment
  timestamp: Date;
  blockchainHash: string;
  status: 'pending' | 'confirmed' | 'failed';
  ngoAllocation?: NGOAllocation[];
}

export interface NGOAllocation {
  ngoId: string;
  ngoName: string;
  allocatedAmount: number;
  percentage: number;
  projectType: 'tree-planting' | 'renewable-energy' | 'carbon-capture' | 'education';
}

export interface NGO {
  id: string;
  name: string;
  description: string;
  projectTypes: string[];
  totalFundsReceived: number;
  treesPlanted: number;
  carbonOffset: number;
  efficiency: number;
  location: string;
  verified: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'vehicle-owner' | 'ngo' | 'admin';
  vehicles?: Vehicle[];
  totalEmissions: number;
  totalPaid: number;
  carbonScore: number;
  joinedDate: Date;
}

export interface DashboardStats {
  totalVehicles: number;
  totalEmissions: number;
  totalTransactions: number;
  totalTreesPlanted: number;
  carbonNeutralized: number;
  activeNGOs: number;
}