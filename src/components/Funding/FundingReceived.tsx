import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar,
  Building,
  CreditCard,
  Download,
  Filter,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';

const FundingReceived: React.FC = () => {
  const { user } = useApp();
  const [timeRange, setTimeRange] = useState<'month' | 'quarter' | 'year'>('month');

  const fundingData = [
    { month: 'Jan', amount: 425000, transactions: 45, ngos: 3 },
    { month: 'Feb', amount: 380000, transactions: 52, ngos: 4 },
    { month: 'Mar', amount: 520000, transactions: 48, ngos: 3 },
    { month: 'Apr', amount: 610000, transactions: 55, ngos: 5 },
    { month: 'May', amount: 485000, transactions: 62, ngos: 4 },
    { month: 'Jun', amount: 675000, transactions: 68, ngos: 6 }
  ];

  const fundingBySource = [
    { source: 'Vehicle Emissions', amount: 2850000, percentage: 65, color: '#ef4444' },
    { source: 'Corporate Partnerships', amount: 980000, percentage: 22, color: '#3b82f6' },
    { source: 'Individual Donations', amount: 440000, percentage: 10, color: '#22c55e' },
    { source: 'Government Grants', amount: 130000, percentage: 3, color: '#f59e0b' }
  ];

  const recentTransactions = [
    {
      id: '1',
      date: '2024-12-20',
      amount: 15750,
      source: 'Vehicle Emission Payment',
      donor: 'Ujwal HM',
      status: 'completed',
      transactionId: 'TXN001234',
      project: 'Karnataka Forest Restoration'
    },
    {
      id: '2',
      date: '2024-12-19',
      amount: 25000,
      source: 'Corporate Partnership',
      donor: 'Tech Solutions Pvt Ltd',
      status: 'completed',
      transactionId: 'TXN001235',
      project: 'Rural Solar Initiative'
    },
    {
      id: '3',
      date: '2024-12-18',
      amount: 8500,
      source: 'Individual Donation',
      donor: 'Anonymous Donor',
      status: 'pending',
      transactionId: 'TXN001236',
      project: 'Coastal Wind Farm'
    },
    {
      id: '4',
      date: '2024-12-17',
      amount: 45000,
      source: 'Government Grant',
      donor: 'Ministry of Environment',
      status: 'completed',
      transactionId: 'TXN001237',
      project: 'Direct Air Capture Facility'
    },
    {
      id: '5',
      date: '2024-12-16',
      amount: 12300,
      source: 'Vehicle Emission Payment',
      donor: 'Fleet Management Co.',
      status: 'completed',
      transactionId: 'TXN001238',
      project: 'Karnataka Forest Restoration'
    }
  ];

  const projectFunding = [
    { project: 'Karnataka Forest Restoration', received: 1875000, target: 2500000, percentage: 75 },
    { project: 'Rural Solar Initiative', received: 1260000, target: 1800000, percentage: 70 },
    { project: 'Coastal Wind Farm', received: 1920000, target: 3200000, percentage: 60 },
    { project: 'Direct Air Capture Facility', received: 2250000, target: 4500000, percentage: 50 }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'failed': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const totalFunding = fundingData.reduce((sum, data) => sum + data.amount, 0);
  const avgMonthlyFunding = totalFunding / fundingData.length;
  const totalTransactions = fundingData.reduce((sum, data) => sum + data.transactions, 0);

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
              <h1 className="text-3xl font-bold text-gray-900">Funding Received</h1>
              <p className="text-gray-600 mt-2">Track and manage incoming funds for environmental projects</p>
              <p className="text-sm text-green-600 mt-1">Platform by <strong>Ujwal HM</strong></p>
            </div>
            <div className="flex space-x-3">
              <div className="flex bg-gray-100 rounded-lg p-1">
                {['month', 'quarter', 'year'].map((range) => (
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

        {/* Funding Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div 
            className="bg-white rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Funding</p>
                <p className="text-2xl font-bold text-green-600">₹{(totalFunding / 1000000).toFixed(1)}M</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600" />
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
                <p className="text-sm font-medium text-gray-600">Monthly Average</p>
                <p className="text-2xl font-bold text-blue-600">₹{(avgMonthlyFunding / 100000).toFixed(1)}L</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-blue-600" />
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
                <p className="text-sm font-medium text-gray-600">Total Transactions</p>
                <p className="text-2xl font-bold text-purple-600">{totalTransactions}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <CreditCard className="h-6 w-6 text-purple-600" />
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
                <p className="text-sm font-medium text-gray-600">Active Projects</p>
                <p className="text-2xl font-bold text-orange-600">{projectFunding.length}</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <Building className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Funding Trends */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Funding Trends</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={fundingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`₹${(value as number / 1000).toFixed(0)}K`, 'Amount']} />
                <Line 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#22c55e" 
                  strokeWidth={3}
                  name="Funding Amount"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Funding Sources */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Funding Sources</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={fundingBySource}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="amount"
                  label={({ source, percentage }) => `${source}: ${percentage}%`}
                >
                  {fundingBySource.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`₹${(value as number / 1000).toFixed(0)}K`, 'Amount']} />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Project Funding Progress */}
        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">Project Funding Progress</h2>
          <div className="space-y-6">
            {projectFunding.map((project, index) => (
              <motion.div 
                key={project.project}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900">{project.project}</h3>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">
                      ₹{(project.received / 100000).toFixed(1)}L / ₹{(project.target / 100000).toFixed(1)}L
                    </p>
                    <p className="text-sm text-gray-600">{project.percentage}% funded</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${project.percentage}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
            <button className="text-blue-600 hover:text-blue-700 font-medium">View All</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Source</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Donor</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Project</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((transaction, index) => (
                  <motion.tr 
                    key={transaction.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-900">
                          {new Date(transaction.date).toLocaleDateString()}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-lg font-bold text-green-600">
                        ₹{transaction.amount.toLocaleString()}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm text-gray-900">{transaction.source}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm text-gray-900">{transaction.donor}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm text-gray-900">{transaction.project}</div>
                    </td>
                    <td className="py-4 px-4">
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(transaction.status)}`}>
                        {getStatusIcon(transaction.status)}
                        <span className="text-sm font-medium">{transaction.status.toUpperCase()}</span>
                      </div>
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

export default FundingReceived;