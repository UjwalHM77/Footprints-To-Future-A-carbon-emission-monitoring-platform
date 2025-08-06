import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  TreePine, 
  Wind, 
  Zap, 
  Building,
  MapPin,
  Calendar,
  DollarSign,
  Users,
  Target,
  CheckCircle,
  Clock,
  Plus
} from 'lucide-react';
import { motion } from 'framer-motion';

const NGOProjects: React.FC = () => {
  const { ngos } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'tree-planting' | 'renewable-energy' | 'carbon-capture'>('all');

  const projects = [
    {
      id: '1',
      title: 'Karnataka Forest Restoration',
      ngo: 'Green Earth Foundation',
      category: 'tree-planting',
      description: 'Large-scale reforestation project in degraded forest areas of Karnataka',
      location: 'Karnataka, India',
      startDate: '2024-01-15',
      endDate: '2025-12-31',
      budget: 2500000,
      fundsRaised: 1875000,
      treesPlanted: 125000,
      targetTrees: 200000,
      co2Offset: 5000,
      beneficiaries: 15000,
      status: 'active',
      progress: 75,
      images: ['https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=400'],
      milestones: [
        { title: 'Site Preparation', completed: true, date: '2024-02-01' },
        { title: 'Seedling Procurement', completed: true, date: '2024-03-15' },
        { title: 'Community Training', completed: true, date: '2024-04-01' },
        { title: 'Plantation Phase 1', completed: false, date: '2024-12-31' }
      ]
    },
    {
      id: '2',
      title: 'Rural Solar Initiative',
      ngo: 'Renewable Energy Alliance',
      category: 'renewable-energy',
      description: 'Installing solar panels in remote villages to provide clean electricity',
      location: 'Rajasthan, India',
      startDate: '2024-03-01',
      endDate: '2024-11-30',
      budget: 1800000,
      fundsRaised: 1260000,
      treesPlanted: 0,
      targetTrees: 0,
      co2Offset: 3200,
      beneficiaries: 8500,
      status: 'active',
      progress: 60,
      images: ['https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg?auto=compress&cs=tinysrgb&w=400'],
      milestones: [
        { title: 'Site Survey', completed: true, date: '2024-03-15' },
        { title: 'Equipment Procurement', completed: true, date: '2024-05-01' },
        { title: 'Installation Phase 1', completed: false, date: '2024-08-31' },
        { title: 'Grid Connection', completed: false, date: '2024-11-30' }
      ]
    },
    {
      id: '3',
      title: 'Coastal Wind Farm',
      ngo: 'Clean Energy Trust',
      category: 'renewable-energy',
      description: 'Developing wind energy infrastructure along the coastal regions',
      location: 'Tamil Nadu, India',
      startDate: '2024-02-01',
      endDate: '2025-06-30',
      budget: 3200000,
      fundsRaised: 1920000,
      treesPlanted: 0,
      targetTrees: 0,
      co2Offset: 8500,
      beneficiaries: 25000,
      status: 'active',
      progress: 45,
      images: ['https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=400'],
      milestones: [
        { title: 'Environmental Clearance', completed: true, date: '2024-04-01' },
        { title: 'Land Acquisition', completed: true, date: '2024-06-15' },
        { title: 'Turbine Installation', completed: false, date: '2024-12-31' },
        { title: 'Grid Integration', completed: false, date: '2025-06-30' }
      ]
    },
    {
      id: '4',
      title: 'Direct Air Capture Facility',
      ngo: 'Carbon Capture Initiative',
      category: 'carbon-capture',
      description: 'Building advanced carbon capture and storage technology',
      location: 'Gujarat, India',
      startDate: '2024-04-01',
      endDate: '2025-03-31',
      budget: 4500000,
      fundsRaised: 2250000,
      treesPlanted: 0,
      targetTrees: 0,
      co2Offset: 12000,
      beneficiaries: 50000,
      status: 'active',
      progress: 35,
      images: ['https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg?auto=compress&cs=tinysrgb&w=400'],
      milestones: [
        { title: 'Technology Selection', completed: true, date: '2024-05-01' },
        { title: 'Site Construction', completed: false, date: '2024-10-31' },
        { title: 'Equipment Installation', completed: false, date: '2024-12-31' },
        { title: 'Operational Testing', completed: false, date: '2025-03-31' }
      ]
    }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'tree-planting': return TreePine;
      case 'renewable-energy': return category.includes('wind') ? Wind : Zap;
      case 'carbon-capture': return Building;
      default: return TreePine;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'tree-planting': return 'text-green-600 bg-green-100';
      case 'renewable-energy': return 'text-blue-600 bg-blue-100';
      case 'carbon-capture': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'completed': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const totalBudget = filteredProjects.reduce((sum, p) => sum + p.budget, 0);
  const totalRaised = filteredProjects.reduce((sum, p) => sum + p.fundsRaised, 0);
  const totalCO2Offset = filteredProjects.reduce((sum, p) => sum + p.co2Offset, 0);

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
              <h1 className="text-3xl font-bold text-gray-900">NGO Environmental Projects</h1>
              <p className="text-gray-600 mt-2">Track and support carbon offset initiatives</p>
              <p className="text-sm text-green-600 mt-1">Platform by <strong>Ujwal HM</strong></p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              <Plus className="h-5 w-5" />
              <span>Propose Project</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Project Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div 
            className="bg-white rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Projects</p>
                <p className="text-2xl font-bold text-blue-600">{filteredProjects.length}</p>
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
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Budget</p>
                <p className="text-2xl font-bold text-green-600">₹{(totalBudget / 1000000).toFixed(1)}M</p>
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
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">CO₂ Offset</p>
                <p className="text-2xl font-bold text-purple-600">{totalCO2Offset.toLocaleString()} tons</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <TreePine className="h-6 w-6 text-purple-600" />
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
                <p className="text-sm font-medium text-gray-600">Funding Rate</p>
                <p className="text-2xl font-bold text-orange-600">{Math.round((totalRaised / totalBudget) * 100)}%</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Category Filter */}
        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center space-x-4">
            <span className="font-medium text-gray-700">Filter by Category:</span>
            <div className="flex space-x-2">
              {['all', 'tree-planting', 'renewable-energy', 'carbon-capture'].map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category === 'all' ? 'All Projects' : 
                   category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => {
            const CategoryIcon = getCategoryIcon(project.category);
            const fundingPercentage = (project.fundsRaised / project.budget) * 100;
            
            return (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
              >
                <div className="relative h-48">
                  <img 
                    src={project.images[0]} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(project.category)}`}>
                      {project.category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {project.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{project.ngo}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <MapPin className="h-4 w-4" />
                        <span>{project.location}</span>
                      </div>
                    </div>
                    <div className="bg-green-100 p-2 rounded-lg">
                      <CategoryIcon className="h-6 w-6 text-green-600" />
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{project.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-1">
                        <DollarSign className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-700">Funding</span>
                      </div>
                      <p className="text-lg font-bold text-green-600">
                        ₹{(project.fundsRaised / 100000).toFixed(1)}L / ₹{(project.budget / 100000).toFixed(1)}L
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-1">
                        <TreePine className="h-4 w-4 text-purple-600" />
                        <span className="text-sm font-medium text-gray-700">CO₂ Offset</span>
                      </div>
                      <p className="text-lg font-bold text-purple-600">{project.co2Offset} tons</p>
                    </div>
                  </div>

                  {project.treesPlanted > 0 && (
                    <div className="bg-green-50 rounded-lg p-3 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-green-800">Trees Planted</span>
                        <span className="text-lg font-bold text-green-600">
                          {project.treesPlanted.toLocaleString()} / {project.targetTrees.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Project Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Project Milestones</h4>
                    <div className="space-y-2">
                      {project.milestones.slice(0, 2).map((milestone, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          {milestone.completed ? 
                            <CheckCircle className="h-4 w-4 text-green-500" /> :
                            <Clock className="h-4 w-4 text-yellow-500" />
                          }
                          <span className={`text-sm ${milestone.completed ? 'text-gray-900' : 'text-gray-600'}`}>
                            {milestone.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{project.beneficiaries.toLocaleString()} beneficiaries</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium text-sm"
                      >
                        View Details
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                      >
                        Support Project
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default NGOProjects;