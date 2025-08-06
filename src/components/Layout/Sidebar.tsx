import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  Home, 
  Car, 
  Activity, 
  CreditCard, 
  Building,
  BarChart3,
  Settings,
  TreePine,
  Coins
} from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const { user } = useApp();

  const vehicleOwnerMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'vehicles', label: 'My Vehicles', icon: Car },
    { id: 'emissions', label: 'Emission Tracking', icon: Activity },
    { id: 'transactions', label: 'Carbon Payments', icon: CreditCard },
    { id: 'offset', label: 'Carbon Offset', icon: TreePine },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const ngoMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'projects', label: 'Projects', icon: TreePine },
    { id: 'funding', label: 'Funding Received', icon: Coins },
    { id: 'impact', label: 'Impact Report', icon: BarChart3 },
    { id: 'partnerships', label: 'Partnerships', icon: Building },
  ];

  const adminMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'vehicles', label: 'All Vehicles', icon: Car },
    { id: 'transactions', label: 'All Transactions', icon: CreditCard },
    { id: 'ngos', label: 'NGO Management', icon: Building },
    { id: 'analytics', label: 'System Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const menuItems = user?.role === 'ngo' ? ngoMenuItems : 
                   user?.role === 'admin' ? adminMenuItems : 
                   vehicleOwnerMenuItems;

  return (
    <motion.div 
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="w-64 bg-white shadow-lg h-full border-r border-gray-200"
    >
      <nav className="mt-8">
        <div className="px-4 space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-all ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                    : 'text-gray-700 hover:bg-green-50 hover:text-green-700'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </motion.button>
            );
          })}
        </div>
        
        <motion.div 
          className="mt-8 mx-4 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-sm font-semibold text-green-800 mb-2">🌱 Carbon Impact</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-green-600">Trees Planted</span>
              <span className="font-bold text-green-800">245K+</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-green-600">CO₂ Offset</span>
              <span className="font-bold text-green-800">8.2K tons</span>
            </div>
          </div>
          <div className="mt-3 text-xs text-green-700">
            <strong>Platform by Ujwal HM</strong>
          </div>
        </motion.div>
      </nav>
    </motion.div>
  );
};

export default Sidebar;