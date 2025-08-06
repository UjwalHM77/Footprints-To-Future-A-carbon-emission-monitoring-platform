import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  Activity, 
  MapPin, 
  Clock, 
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Car,
  Zap,
  Filter,
  Calendar
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { motion } from 'framer-motion';

const EmissionTracking: React.FC = () => {
  const { vehicles, emissions } = useApp();
  const [selectedVehicle, setSelectedVehicle] = useState<string>('all');
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month'>('day');

  const emissionData = [
    { time: '00:00', co2: 2.1, speed: 45, fuel: 8.2 },
    { time: '04:00', co2: 1.8, speed: 35, fuel: 7.1 },
    { time: '08:00', co2: 3.2, speed: 65, fuel: 9.8 },
    { time: '12:00', co2: 2.8, speed: 55, fuel: 8.9 },
    { time: '16:00', co2: 3.5, speed: 70, fuel: 10.2 },
    { time: '20:00', co2: 2.3, speed: 50, fuel: 8.5 },
  ];

  const realtimeData = [
    {
      id: '1',
      vehicleId: '1',
      licensePlate: 'KA01AB1234',
      currentCO2: 2.3,
      location: 'Bangalore, Koramangala',
      speed: 45,
      fuelConsumption: 8.5,
      status: 'active',
      lastUpdate: new Date()
    },
    {
      id: '2',
      vehicleId: '2',
      licensePlate: 'KA02CD5678',
      currentCO2: 0.1,
      location: 'Bangalore, Electronic City',
      speed: 60,
      fuelConsumption: 0.0,
      status: 'active',
      lastUpdate: new Date()
    }
  ];

  const getEmissionStatus = (co2: number) => {
    if (co2 < 1) return { status: 'low', color: 'text-green-600', bg: 'bg-green-100', icon: CheckCircle };
    if (co2 < 3) return { status: 'medium', color: 'text-yellow-600', bg: 'bg-yellow-100', icon: AlertTriangle };
    return { status: 'high', color: 'text-red-600', bg: 'bg-red-100', icon: AlertTriangle };
  };

  const totalEmissions = realtimeData.reduce((sum, data) => sum + data.currentCO2, 0);
  const avgEmission = totalEmissions / realtimeData.length;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Real-time Emission Tracking</h1>
              <p className="text-gray-600 mt-2">Monitor live CO₂ emissions from your vehicles</p>
              <p className="text-sm text-green-600 mt-1">Platform by <strong>Ujwal HM</strong></p>
            </div>
            <div className="flex space-x-3">
              <select 
                value={selectedVehicle}
                onChange={(e) => setSelectedVehicle(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
              >
                <option value="all">All Vehicles</option>
                {vehicles.map(v => (
                  <option key={v.id} value={v.id}>{v.licensePlate}</option>
                ))}
              </select>
              <div className="flex bg-gray-100 rounded-lg p-1">
                {['day', 'week', 'month'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range as any)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      timeRange === range
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {range.charAt(0).toUpperCase() + range.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div 
            className="bg-white rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Vehicles</p>
                <p className="text-2xl font-bold text-blue-600">{realtimeData.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Car className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total CO₂ Now</p>
                <p className="text-2xl font-bold text-red-600">{totalEmissions.toFixed(1)} kg/h</p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <Activity className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Emission</p>
                <p className="text-2xl font-bold text-yellow-600">{avgEmission.toFixed(1)} kg/h</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-white rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Low Emission</p>
                <p className="text-2xl font-bold text-green-600">
                  {realtimeData.filter(d => d.currentCO2 < 1).length}
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Emission Trends Chart */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">CO₂ Emission Trends</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={emissionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="co2" 
                  stroke="#ef4444" 
                  fill="#fecaca"
                  name="CO₂ (kg/h)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Speed vs Emission */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Speed vs Emission</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={emissionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="speed" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  name="Speed (km/h)"
                />
                <Line 
                  type="monotone" 
                  dataKey="co2" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  name="CO₂ (kg/h)"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Real-time Vehicle Data */}
        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">Live Vehicle Monitoring</h2>
          <div className="space-y-4">
            {realtimeData.map((data, index) => {
              const emissionStatus = getEmissionStatus(data.currentCO2);
              const StatusIcon = emissionStatus.icon;
              
              return (
                <motion.div 
                  key={data.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center justify-between p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Car className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{data.licensePlate}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{data.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-6 text-center">
                    <div>
                      <div className={`text-lg font-bold ${emissionStatus.color}`}>
                        {data.currentCO2} kg/h
                      </div>
                      <p className="text-xs text-gray-500">CO₂ Emission</p>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-blue-600">
                        {data.speed} km/h
                      </div>
                      <p className="text-xs text-gray-500">Speed</p>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-orange-600">
                        {data.fuelConsumption} L/h
                      </div>
                      <p className="text-xs text-gray-500">Fuel Rate</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${emissionStatus.bg}`}>
                      <StatusIcon className={`h-4 w-4 ${emissionStatus.color}`} />
                      <span className={`text-sm font-medium ${emissionStatus.color}`}>
                        {emissionStatus.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Clock className="h-4 w-4" />
                        <span>Live</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EmissionTracking;