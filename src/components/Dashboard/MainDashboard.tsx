import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  Car, 
  Activity, 
  CreditCard, 
  TreePine,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Leaf
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { motion } from 'framer-motion';

const MainDashboard: React.FC = () => {
  const { user, stats, vehicles, transactions } = useApp();

  const emissionData = [
    { month: 'Jan', emissions: 120, offset: 80 },
    { month: 'Feb', emissions: 110, offset: 85 },
    { month: 'Mar', emissions: 105, offset: 90 },
    { month: 'Apr', emissions: 95, offset: 95 },
    { month: 'May', emissions: 85, offset: 100 },
    { month: 'Jun', emissions: 80, offset: 105 },
  ];

  const vehicleTypeData = [
    { name: 'Petrol', value: 45, color: '#ef4444' },
    { name: 'Diesel', value: 30, color: '#f97316' },
    { name: 'Electric', value: 15, color: '#22c55e' },
    { name: 'Hybrid', value: 10, color: '#3b82f6' },
  ];

  const ngoFundingData = [
    { name: 'Green Earth Foundation', funding: 2500000, trees: 125000 },
    { name: 'Carbon Capture Initiative', funding: 1800000, trees: 0 },
    { name: 'Renewable Energy Alliance', funding: 1200000, trees: 60000 },
    { name: 'Ocean Conservation Trust', funding: 900000, trees: 45000 },
  ];

  const dashboardStats = [
    { 
      label: 'Total Vehicles Monitored', 
      value: stats.totalVehicles.toLocaleString(), 
      icon: Car, 
      color: 'bg-blue-500',
      trend: '+12%',
      trendUp: true
    },
    { 
      label: 'CO₂ Emissions (tons)', 
      value: (stats.totalEmissions / 1000).toFixed(1) + 'K', 
      icon: Activity, 
      color: 'bg-red-500',
      trend: '-8%',
      trendUp: false
    },
    { 
      label: 'Carbon Transactions', 
      value: stats.totalTransactions.toLocaleString(), 
      icon: CreditCard, 
      color: 'bg-green-500',
      trend: '+25%',
      trendUp: true
    },
    { 
      label: 'Trees Planted', 
      value: (stats.totalTreesPlanted / 1000).toFixed(0) + 'K', 
      icon: TreePine, 
      color: 'bg-emerald-500',
      trend: '+18%',
      trendUp: true
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Welcome back, {user?.name?.split(' ')[0] || 'User'}!
          </h1>
          <p className="text-gray-600 mt-2">Monitor emissions, track payments, and contribute to carbon neutrality</p>
          <div className="mt-4 flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-gray-600">Platform by <strong className="text-green-600">Ujwal HM</strong></span>
            </div>
            <div className="flex items-center space-x-2">
              <Leaf className="h-4 w-4 text-green-500" />
              <span className="text-gray-600">Real-time Blockchain Integration</span>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat, index) => {
            const Icon = stat.icon;
            const TrendIcon = stat.trendUp ? TrendingUp : TrendingDown;
            return (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    <div className={`flex items-center space-x-1 mt-2 ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                      <TrendIcon className="h-4 w-4" />
                      <span className="text-sm font-medium">{stat.trend}</span>
                    </div>
                  </div>
                  <div className={`${stat.color} p-4 rounded-xl shadow-lg`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Emission Trends */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Emission vs Offset Trends</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={emissionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="emissions" 
                  stroke="#ef4444" 
                  strokeWidth={3}
                  name="CO₂ Emissions (tons)"
                />
                <Line 
                  type="monotone" 
                  dataKey="offset" 
                  stroke="#22c55e" 
                  strokeWidth={3}
                  name="Carbon Offset (tons)"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Vehicle Distribution */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Vehicle Type Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={vehicleTypeData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {vehicleTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* NGO Funding Distribution */}
        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">NGO Funding & Impact Distribution</h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={ngoFundingData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Bar yAxisId="left" dataKey="funding" fill="#3b82f6" name="Funding (₹)" />
              <Bar yAxisId="right" dataKey="trees" fill="#22c55e" name="Trees Planted" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Transactions */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Carbon Transactions</h2>
            <div className="space-y-4">
              {transactions.slice(0, 5).map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <CreditCard className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">₹{transaction.totalAmount}</p>
                      <p className="text-sm text-gray-600">{transaction.emissionAmount} kg CO₂</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${
                      transaction.status === 'confirmed' ? 'text-green-600' : 
                      transaction.status === 'pending' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {transaction.status.toUpperCase()}
                    </p>
                    <p className="text-xs text-gray-500">
                      {transaction.timestamp.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Carbon Impact Summary */}
          <motion.div 
            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-lg p-6 border border-green-200"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h2 className="text-xl font-bold text-green-800 mb-6">Your Carbon Impact</h2>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">
                  {user?.carbonScore || 75}%
                </div>
                <p className="text-green-700">Carbon Neutrality Score</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-gray-900">
                    {((user?.totalEmissions || 0) / 1000).toFixed(1)}
                  </div>
                  <p className="text-sm text-gray-600">Tons CO₂ Emitted</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-green-600">
                    ₹{(user?.totalPaid || 0).toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-600">Carbon Payments</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h3 className="font-semibold text-green-800 mb-3">Your Contribution Impact</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Trees Planted</span>
                    <span className="font-bold text-green-600">1,250+</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">CO₂ Offset</span>
                    <span className="font-bold text-green-600">25 tons</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">NGOs Supported</span>
                    <span className="font-bold text-green-600">3</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm text-green-700 mb-2">
                  <strong>Platform developed by Ujwal HM</strong>
                </p>
                <p className="text-xs text-green-600">
                  Blockchain-powered carbon neutrality solution
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MainDashboard;