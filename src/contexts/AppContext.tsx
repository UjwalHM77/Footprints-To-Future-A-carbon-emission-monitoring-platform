import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Vehicle, EmissionReading, CarbonTransaction, NGO, DashboardStats } from '../types';

interface AppContextType {
  user: User | null;
  vehicles: Vehicle[];
  emissions: EmissionReading[];
  transactions: CarbonTransaction[];
  ngos: NGO[];
  stats: DashboardStats;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  addVehicle: (vehicle: Omit<Vehicle, 'id'>) => void;
  processEmission: (vehicleId: string, emission: number) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data
  const [vehicles] = useState<Vehicle[]>([
    {
      id: '1',
      licensePlate: 'KA01AB1234',
      make: 'Toyota',
      model: 'Camry',
      year: 2020,
      fuelType: 'petrol',
      ownerId: '1',
      currentEmission: 2.3,
      totalEmissions: 1250.5,
      lastUpdated: new Date()
    },
    {
      id: '2',
      licensePlate: 'KA02CD5678',
      make: 'Tesla',
      model: 'Model 3',
      year: 2023,
      fuelType: 'electric',
      ownerId: '2',
      currentEmission: 0.1,
      totalEmissions: 45.2,
      lastUpdated: new Date()
    }
  ]);

  const [emissions] = useState<EmissionReading[]>([
    {
      id: '1',
      vehicleId: '1',
      timestamp: new Date(),
      co2Amount: 2.3,
      location: { lat: 12.9716, lng: 77.5946, address: 'Bangalore, India' },
      speed: 60,
      fuelConsumption: 8.5,
      distance: 25.3
    }
  ]);

  const [transactions] = useState<CarbonTransaction[]>([
    {
      id: '1',
      vehicleId: '1',
      ownerId: '1',
      emissionAmount: 2.3,
      carbonPrice: 50,
      totalAmount: 115,
      timestamp: new Date(),
      blockchainHash: '0x1234567890abcdef',
      status: 'confirmed',
      ngoAllocation: [
        {
          ngoId: '1',
          ngoName: 'Green Earth Foundation',
          allocatedAmount: 57.5,
          percentage: 50,
          projectType: 'tree-planting'
        },
        {
          ngoId: '2',
          ngoName: 'Carbon Capture Initiative',
          allocatedAmount: 57.5,
          percentage: 50,
          projectType: 'carbon-capture'
        }
      ]
    }
  ]);

  const [ngos] = useState<NGO[]>([
    {
      id: '1',
      name: 'Green Earth Foundation',
      description: 'Leading reforestation efforts across India',
      projectTypes: ['tree-planting', 'education'],
      totalFundsReceived: 2500000,
      treesPlanted: 125000,
      carbonOffset: 5000,
      efficiency: 95,
      location: 'Bangalore, India',
      verified: true
    },
    {
      id: '2',
      name: 'Carbon Capture Initiative',
      description: 'Advanced carbon capture and storage solutions',
      projectTypes: ['carbon-capture', 'renewable-energy'],
      totalFundsReceived: 1800000,
      treesPlanted: 0,
      carbonOffset: 3200,
      efficiency: 88,
      location: 'Mumbai, India',
      verified: true
    }
  ]);

  const [stats] = useState<DashboardStats>({
    totalVehicles: 15420,
    totalEmissions: 125000,
    totalTransactions: 8950,
    totalTreesPlanted: 245000,
    carbonNeutralized: 8200,
    activeNGOs: 12
  });

  useEffect(() => {
    // Check for stored user data
    const storedUser = localStorage.getItem('footprints_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: '1',
      name: email.includes('ujwal') ? 'Ujwal HM' : email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email,
      role: email.includes('ngo') ? 'ngo' : email.includes('admin') ? 'admin' : 'vehicle-owner',
      totalEmissions: 1250.5,
      totalPaid: 62525,
      carbonScore: 75,
      joinedDate: new Date('2024-01-15')
    };

    setUser(mockUser);
    localStorage.setItem('footprints_user', JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('footprints_user');
  };

  const addVehicle = (vehicleData: Omit<Vehicle, 'id'>) => {
    // Mock implementation
    console.log('Adding vehicle:', vehicleData);
  };

  const processEmission = (vehicleId: string, emission: number) => {
    // Mock blockchain transaction processing
    console.log(`Processing emission for vehicle ${vehicleId}: ${emission} kg CO2`);
  };

  return (
    <AppContext.Provider value={{
      user,
      vehicles,
      emissions,
      transactions,
      ngos,
      stats,
      login,
      logout,
      addVehicle,
      processEmission,
      isLoading
    }}>
      {children}
    </AppContext.Provider>
  );
};