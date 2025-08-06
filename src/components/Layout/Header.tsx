import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { Leaf, Bell, Settings, LogOut, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const { user, logout } = useApp();

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-gradient-to-r from-green-600 to-emerald-700 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="bg-white p-2 rounded-full mr-3">
              <Leaf className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Footprints to Future</h1>
              <p className="text-xs text-green-100">Carbon Emission Monitoring by Ujwal HM</p>
            </div>
          </motion.div>
          
          <div className="flex items-center space-x-4">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 text-green-100 hover:text-white hover:bg-green-500 rounded-full transition-colors"
            >
              <Bell className="h-5 w-5" />
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 text-green-100 hover:text-white hover:bg-green-500 rounded-full transition-colors"
            >
              <Settings className="h-5 w-5" />
            </motion.button>
            
            <div className="flex items-center space-x-3">
              <div className="bg-white p-2 rounded-full">
                <User className="h-6 w-6 text-green-600" />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-white">{user?.name}</p>
                <p className="text-xs text-green-100 capitalize">{user?.role?.replace('-', ' ')}</p>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={logout}
              className="flex items-center space-x-2 px-4 py-2 text-sm text-green-100 hover:bg-green-500 rounded-lg transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;