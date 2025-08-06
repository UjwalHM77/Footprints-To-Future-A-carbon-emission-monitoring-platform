import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  TreePine, 
  Leaf, 
  Wind, 
  Zap,
  Building,
  DollarSign,
  TrendingUp,
  CheckCircle,
  Plus,
  Target
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

const CarbonOffset: React.FC = () => {
  const { user, ngos } = useApp();
  const [selectedProject, setSelectedProject] = useState<string>('');

  const offsetProjects = [
    {
      id: '1',
      name: 'Reforestation Initiative',
      type: 'tree-planting',
      ngo: 'Green Earth Foundation',
      costPerTon: 50,
      description: 'Plant native trees in degraded forest areas',
      impact: '1 tree = 22kg CO₂/year',
      icon: TreePine,
      color: '#22c55e',
      available: 500,
      purchased: 125
    },
    {
      id: '2',
      name: 'Solar Energy Project',
      type: 'renewable-energy',
      ngo: 'Renewable Energy Alliance',
      costPerTon: 75,
      description: 'Install solar panels in rural communities',
      impact: '1kW = 1.5 tons CO₂/year',
      icon: Zap,
      color: '#f59e0b',
      available: 300,
      purchased: 85
    },
    {
      id: '3',
      name: 'Wind Farm Development',
      type: 'renewable-energy',
      ngo: 'Clean Energy Trust',
      costPerTon: 65,
      description: 'Build wind turbines for clean electricity',
      impact: '1 turbine = 2000 tons CO₂/year',
      icon: Wind,
      color: '#3b82f6',
      available: 200,
      purchased: 45
    },
    {
      id: '4',
      name: 'Carbon Capture Technology',
      type: 'carbon-capture',
      ngo: 'Carbon Capture Initiative',
      costPerTon: 100,
      description: 'Direct air capture and storage systems',
      impact: '1 unit = 1000 tons CO₂/year',
      icon: Building,
      color: '#8b5cf6',
      available: 150,
      purchased: 25
    }
  ];

  const userOffsetData = [
    { month: 'Jan', offset: 15, emission: 25 },
    { month: 'Feb', offset: 18, emission: 22 },
    { month: 'Mar', offset: 22, emission: 20 },
    { month: 'Apr', offset: 25, emission: 18 },
    { month: 'May', offset: 28, emission: 16 },
    { month: 'Jun', offset: 30, emission: 15 }
  ];

  const offsetDistribution = [
    { name: 'Tree Planting', value: 45, color: '#22c55e' },
    { name: 'Solar Energy', value: 25, color: '#f59e0b' },
    { name: 'Wind Energy', value: 20, color: '#3b82f6' },
    { name: 'Carbon Capture', value: 10, color: '#8b5cf6' }
  ];

  const totalOffset = userOffsetData.reduce((sum, data) => sum + data.offset, 0);
  const totalEmissions = userOffsetData.reduce((sum, data) => sum + data.emission, 0);
  const offsetPercentage = Math.round((totalOffset / totalEmissions) * 100);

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
              <h1 className="text-3xl font-bold text-gray-900">Carbon Offset Programs</h1>
              <p className="text-gray-600 mt-2">Neutralize your carbon footprint through verified projects</p>
              <p className="text-sm text-green-600 mt-1">Platform by <strong>Ujwal HM</strong></p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              <Plus className="h-5 w-5" />
              <span>Purchase Offsets</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Offset Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div 
            className="bg-white rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Offset</p>
                <p className="text-2xl font-bold text-green-600">{totalOffset} tons</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Leaf className="h-6 w-6 text-green-600" />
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
                <p className="text-sm font-medium text-gray-600">Neutrality %</p>
                <p className="text-2xl font-bold text-blue-600">{offsetPercentage}%</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Target className="h-6 w-6 text-blue-600" />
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
                <p className="text-sm font-medium text-gray-600">Trees Planted</p>
                <p className="text-2xl font-bold text-green-600">1,250</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <TreePine className="h-6 w-6 text-green-600" />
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
                <p className="text-sm font-medium text-gray-600">Investment</p>
                <p className="text-2xl font-bold text-purple-600">₹{(totalOffset * 60).toLocaleString()}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Offset Progress Chart */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Offset vs Emissions</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={userOffsetData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="emission" fill="#ef4444" name="Emissions (tons)" />
                <Bar dataKey="offset" fill="#22c55e" name="Offset (tons)" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Offset Distribution */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Offset Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={offsetDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {offsetDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Available Offset Projects */}
        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">Available Offset Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {offsetProjects.map((project, index) => {
              const Icon = project.icon;
              const completionRate = (project.purchased / project.available) * 100;
              
              return (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 rounded-lg" style={{ backgroundColor: `${project.color}20` }}>
                        <Icon className="h-6 w-6" style={{ color: project.color }} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{project.name}</h3>
                        <p className="text-sm text-gray-600">{project.ngo}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold" style={{ color: project.color }}>
                        ₹{project.costPerTon}/ton
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-700 mb-4">{project.description}</p>
                  
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <p className="text-sm font-medium text-gray-900 mb-1">Environmental Impact</p>
                    <p className="text-sm text-green-600">{project.impact}</p>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progress</span>
                      <span>{project.purchased}/{project.available} tons</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${completionRate}%`,
                          backgroundColor: project.color 
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-2 px-4 rounded-lg font-medium text-white transition-colors"
                      style={{ backgroundColor: project.color }}
                    >
                      Purchase Offset
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Learn More
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Carbon Neutrality Goal */}
        <motion.div 
          className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl shadow-lg p-6 border border-green-200"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-green-800 mb-2">Carbon Neutrality Goal</h2>
              <p className="text-green-700">
                You're {offsetPercentage}% carbon neutral! 
                {offsetPercentage >= 100 ? ' 🎉 Congratulations!' : ` Offset ${(totalEmissions - totalOffset).toFixed(1)} more tons to achieve 100% neutrality.`}
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">{offsetPercentage}%</div>
              <p className="text-sm text-green-700">Carbon Neutral</p>
            </div>
          </div>
          
          <div className="mt-4 w-full bg-green-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(offsetPercentage, 100)}%` }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CarbonOffset;