import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  Download,
  Filter,
  Eye,
  Users,
  Car,
  DollarSign
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { motion } from 'framer-motion';

const Analytics: React.FC = () => {
  const { stats } = useApp();
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [selectedMetric, setSelectedMetric] = useState<'emissions' | 'transactions' | 'offset'>('emissions');

  const emissionTrends = [
    { month: 'Jan', emissions: 120, transactions: 45, offset: 80, revenue: 125000 },
    { month: 'Feb', emissions: 110, transactions: 52, offset: 85, revenue: 135000 },
    { month: 'Mar', emissions: 105, transactions: 48, offset: 90, revenue: 142000 },
    { month: 'Apr', emissions: 95, transactions: 55, offset: 95, revenue: 158000 },
    { month: 'May', emissions: 85, transactions: 62, offset: 100, revenue: 165000 },
    { month: 'Jun', emissions: 80, transactions: 68, offset: 105, revenue: 172000 }
  ];

  const vehicleTypeAnalysis = [
    { type: 'Petrol', count: 6930, emissions: 45000, color: '#ef4444' },
    { type: 'Diesel', count: 4626, emissions: 38000, color: '#f97316' },
    { type: 'Electric', count: 2313, emissions: 2000, color: '#22c55e' },
    { type: 'Hybrid', count: 1551, emissions: 8000, color: '#3b82f6' }
  ];

  const ngoPerformance = [
    { ngo: 'Green Earth Foundation', funding: 2500000, trees: 125000, efficiency: 95 },
    { ngo: 'Carbon Capture Initiative', funding: 1800000, trees: 0, efficiency: 88 },
    { ngo: 'Renewable Energy Alliance', funding: 1200000, trees: 60000, efficiency: 92 },
    { ngo: 'Ocean Conservation Trust', funding: 900000, trees: 45000, efficiency: 85 }
  ];

  const regionalData = [
    { region: 'Bangalore', vehicles: 4500, emissions: 35000, offset: 28000 },
    { region: 'Mumbai', vehicles: 3200, emissions: 28000, offset: 22000 },
    { region: 'Delhi', vehicles: 2800, emissions: 32000, offset: 18000 },
    { region: 'Chennai', vehicles: 2400, emissions: 22000, offset: 20000 },
    { region: 'Hyderabad', vehicles: 1800, emissions: 18000, offset: 15000 },
    { region: 'Pune', vehicles: 1620, emissions: 15000, offset: 12000 }
  ];

  const performanceMetrics = [
    { metric: 'Emission Reduction', value: 85, fullMark: 100 },
    { metric: 'NGO Efficiency', value: 92, fullMark: 100 },
    { metric: 'User Engagement', value: 78, fullMark: 100 },
    { metric: 'Carbon Neutrality', value: 75, fullMark: 100 },
    { metric: 'Platform Growth', value: 88, fullMark: 100 },
    { metric: 'Revenue Growth', value: 82, fullMark: 100 }
  ];

  const kpiCards = [
    {
      title: 'Total Revenue',
      value: '₹8.2M',
      change: '+15.3%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Active Users',
      value: '15.4K',
      change: '+12.8%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Avg. Emission/Vehicle',
      value: '8.1 kg/day',
      change: '-8.2%',
      trend: 'down',
      icon: Car,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      title: 'Platform Efficiency',
      value: '94.2%',
      change: '+2.1%',
      trend: 'up',
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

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
              <h1 className="text-3xl font-bold text-gray-900">Advanced Analytics</h1>
              <p className="text-gray-600 mt-2">Comprehensive insights and performance metrics</p>
              <p className="text-sm text-green-600 mt-1">Platform by <strong>Ujwal HM</strong></p>
            </div>
            <div className="flex space-x-3">
              <div className="flex bg-gray-100 rounded-lg p-1">
                {['week', 'month', 'quarter', 'year'].map((range) => (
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
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Export Report</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiCards.map((kpi, index) => {
            const Icon = kpi.icon;
            const TrendIcon = kpi.trend === 'up' ? TrendingUp : TrendingDown;
            return (
              <motion.div 
                key={kpi.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${kpi.bgColor} p-3 rounded-lg`}>
                    <Icon className={`h-6 w-6 ${kpi.color}`} />
                  </div>
                  <div className={`flex items-center space-x-1 ${
                    kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendIcon className="h-4 w-4" />
                    <span className="text-sm font-medium">{kpi.change}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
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
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Emission & Offset Trends</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={emissionTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="emissions" 
                  stackId="1"
                  stroke="#ef4444" 
                  fill="#fecaca"
                  name="Emissions (tons)"
                />
                <Area 
                  type="monotone" 
                  dataKey="offset" 
                  stackId="2"
                  stroke="#22c55e" 
                  fill="#bbf7d0"
                  name="Offset (tons)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Revenue Growth */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Revenue & Transactions</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={emissionTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Bar yAxisId="left" dataKey="transactions" fill="#3b82f6" name="Transactions" />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  name="Revenue (₹)"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Vehicle Type Analysis */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Vehicle Type Analysis</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={vehicleTypeAnalysis}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                  label={({ type, count }) => `${type}: ${count}`}
                >
                  {vehicleTypeAnalysis.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Performance Radar */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Platform Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={performanceMetrics}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar
                  name="Performance"
                  dataKey="value"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.3}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Regional Analysis */}
        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">Regional Performance</h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={regionalData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="region" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="vehicles" fill="#3b82f6" name="Vehicles" />
              <Bar dataKey="emissions" fill="#ef4444" name="Emissions (tons)" />
              <Bar dataKey="offset" fill="#22c55e" name="Offset (tons)" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* NGO Performance Table */}
        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">NGO Performance Analysis</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">NGO Partner</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Funding Received</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Trees Planted</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Efficiency</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                </tr>
              </thead>
              <tbody>
                {ngoPerformance.map((ngo, index) => (
                  <motion.tr 
                    key={ngo.ngo}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-4 px-4">
                      <div className="font-medium text-gray-900">{ngo.ngo}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-green-600 font-semibold">
                        ₹{(ngo.funding / 1000000).toFixed(1)}M
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-gray-900">
                        {ngo.trees > 0 ? ngo.trees.toLocaleString() : 'N/A'}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className={`font-semibold ${
                        ngo.efficiency >= 90 ? 'text-green-600' : 
                        ngo.efficiency >= 80 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {ngo.efficiency}%
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        ngo.efficiency >= 90 ? 'bg-green-100 text-green-800' : 
                        ngo.efficiency >= 80 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {ngo.efficiency >= 90 ? 'Excellent' : 
                         ngo.efficiency >= 80 ? 'Good' : 'Needs Improvement'}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;