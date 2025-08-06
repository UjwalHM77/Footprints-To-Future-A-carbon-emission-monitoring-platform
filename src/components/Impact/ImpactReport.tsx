import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  TreePine, 
  Zap, 
  Users, 
  Globe,
  TrendingUp,
  Award,
  Target,
  Calendar,
  Download,
  Share2,
  Eye
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { motion } from 'framer-motion';

const ImpactReport: React.FC = () => {
  const { stats } = useApp();
  const [reportPeriod, setReportPeriod] = useState<'quarter' | 'year' | 'all-time'>('year');

  const impactMetrics = [
    {
      title: 'Trees Planted',
      value: 245000,
      unit: 'trees',
      icon: TreePine,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: '+18%',
      trend: 'up'
    },
    {
      title: 'CO₂ Neutralized',
      value: 8200,
      unit: 'tons',
      icon: Globe,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+15%',
      trend: 'up'
    },
    {
      title: 'Clean Energy Generated',
      value: 12500,
      unit: 'MWh',
      icon: Zap,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      change: '+22%',
      trend: 'up'
    },
    {
      title: 'Lives Impacted',
      value: 125000,
      unit: 'people',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: '+28%',
      trend: 'up'
    }
  ];

  const monthlyImpact = [
    { month: 'Jan', trees: 18000, co2: 650, energy: 850, lives: 8500 },
    { month: 'Feb', trees: 22000, co2: 720, energy: 920, lives: 9200 },
    { month: 'Mar', trees: 25000, co2: 800, energy: 1100, lives: 10500 },
    { month: 'Apr', trees: 28000, co2: 850, energy: 1250, lives: 11200 },
    { month: 'May', trees: 32000, co2: 920, energy: 1400, lives: 12800 },
    { month: 'Jun', trees: 35000, co2: 1000, energy: 1580, lives: 14500 }
  ];

  const projectImpact = [
    { project: 'Karnataka Forest Restoration', trees: 125000, co2: 5000, investment: 2500000 },
    { project: 'Rural Solar Initiative', trees: 0, co2: 3200, investment: 1800000 },
    { project: 'Coastal Wind Farm', trees: 0, co2: 8500, investment: 3200000 },
    { project: 'Direct Air Capture', trees: 0, co2: 12000, investment: 4500000 }
  ];

  const regionalImpact = [
    { region: 'Karnataka', trees: 85000, co2: 3200, color: '#22c55e' },
    { region: 'Rajasthan', trees: 45000, co2: 1800, color: '#3b82f6' },
    { region: 'Tamil Nadu', trees: 65000, co2: 2500, color: '#f59e0b' },
    { region: 'Gujarat', trees: 35000, co2: 1400, color: '#8b5cf6' },
    { region: 'Maharashtra', trees: 15000, co2: 600, color: '#ef4444' }
  ];

  const sustainabilityGoals = [
    { goal: 'Climate Action', progress: 85, target: 100 },
    { goal: 'Clean Energy', progress: 78, target: 100 },
    { goal: 'Life on Land', progress: 92, target: 100 },
    { goal: 'Sustainable Communities', progress: 75, target: 100 },
    { goal: 'Responsible Consumption', progress: 68, target: 100 },
    { goal: 'Partnerships for Goals', progress: 88, target: 100 }
  ];

  const achievements = [
    {
      title: 'Carbon Neutral Milestone',
      description: 'Achieved 100% carbon neutrality for 5,000+ vehicles',
      date: '2024-06-15',
      icon: Award,
      color: 'text-green-600'
    },
    {
      title: 'Million Tree Initiative',
      description: 'Successfully planted 1 million trees across India',
      date: '2024-05-20',
      icon: TreePine,
      color: 'text-green-600'
    },
    {
      title: 'Clean Energy Champion',
      description: 'Generated 10,000 MWh of renewable energy',
      date: '2024-04-10',
      icon: Zap,
      color: 'text-yellow-600'
    },
    {
      title: 'Community Impact Award',
      description: 'Positively impacted 100,000+ lives through projects',
      date: '2024-03-25',
      icon: Users,
      color: 'text-purple-600'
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
              <h1 className="text-3xl font-bold text-gray-900">Environmental Impact Report</h1>
              <p className="text-gray-600 mt-2">Comprehensive analysis of our environmental contributions</p>
              <p className="text-sm text-green-600 mt-1">Platform by <strong>Ujwal HM</strong></p>
            </div>
            <div className="flex space-x-3">
              <div className="flex bg-gray-100 rounded-lg p-1">
                {['quarter', 'year', 'all-time'].map((period) => (
                  <button
                    key={period}
                    onClick={() => setReportPeriod(period as any)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      reportPeriod === period
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {period === 'all-time' ? 'All Time' : period.charAt(0).toUpperCase() + period.slice(1)}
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
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Share2 className="h-4 w-4" />
                <span>Share</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Impact Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {impactMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div 
                key={metric.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${metric.bgColor} p-3 rounded-lg`}>
                    <Icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                  <div className="flex items-center space-x-1 text-green-600">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-sm font-medium">{metric.change}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {metric.value.toLocaleString()} {metric.unit}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Impact Trends */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Monthly Impact Trends</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyImpact}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="trees" 
                  stroke="#22c55e" 
                  strokeWidth={2}
                  name="Trees Planted"
                />
                <Line 
                  type="monotone" 
                  dataKey="co2" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  name="CO₂ Offset (tons)"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Regional Impact Distribution */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Regional Impact Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={regionalImpact}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="trees"
                  label={({ region, trees }) => `${region}: ${(trees/1000).toFixed(0)}K`}
                >
                  {regionalImpact.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Project Impact Analysis */}
        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">Project Impact Analysis</h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={projectImpact}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="project" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Bar yAxisId="left" dataKey="trees" fill="#22c55e" name="Trees Planted" />
              <Bar yAxisId="right" dataKey="co2" fill="#3b82f6" name="CO₂ Offset (tons)" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* UN SDG Progress */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">UN Sustainable Development Goals</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={sustainabilityGoals}>
                <PolarGrid />
                <PolarAngleAxis dataKey="goal" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar
                  name="Progress"
                  dataKey="progress"
                  stroke="#22c55e"
                  fill="#22c55e"
                  fillOpacity={0.3}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Key Achievements */}
          <motion.div 
            className="bg-white rounded-xl shadow-lg p-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">Key Achievements</h2>
            <div className="space-y-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <motion.div 
                    key={achievement.title}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="bg-white p-2 rounded-lg shadow-sm">
                      <Icon className={`h-5 w-5 ${achievement.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{achievement.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span className="text-xs text-gray-500">
                          {new Date(achievement.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Impact Summary */}
        <motion.div 
          className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl shadow-lg p-8 border border-green-200"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Environmental Impact Summary</h2>
            <p className="text-green-700 mb-6 max-w-3xl mx-auto">
              Through our comprehensive carbon emission monitoring platform, we have successfully created a 
              positive environmental impact while building sustainable partnerships with NGOs and communities 
              across India. Our blockchain-powered solution ensures transparency and accountability in every 
              carbon credit transaction.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-2xl font-bold text-green-600 mb-1">245K+</div>
                <p className="text-sm text-green-700">Trees Contributing to Reforestation</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-2xl font-bold text-blue-600 mb-1">8.2K</div>
                <p className="text-sm text-green-700">Tons of CO₂ Neutralized</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="text-2xl font-bold text-purple-600 mb-1">125K+</div>
                <p className="text-sm text-green-700">Lives Positively Impacted</p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-green-700 mb-2">
                <strong>Platform developed by Ujwal HM</strong>
              </p>
              <p className="text-xs text-green-600">
                Revolutionizing carbon emission monitoring through blockchain technology
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ImpactReport;