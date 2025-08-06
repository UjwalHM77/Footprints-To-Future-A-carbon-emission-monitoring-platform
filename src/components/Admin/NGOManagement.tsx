import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  Building, 
  Users, 
  DollarSign, 
  TreePine,
  CheckCircle,
  AlertTriangle,
  Clock,
  Plus,
  Edit,
  Trash2,
  Eye,
  Filter,
  Search
} from 'lucide-react';
import { motion } from 'framer-motion';

const NGOManagement: React.FC = () => {
  const { ngos } = useApp();
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'verified' | 'pending' | 'suspended'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const ngoData = [
    {
      id: '1',
      name: 'Green Earth Foundation',
      description: 'Leading reforestation efforts across India with community-based approach',
      location: 'Bangalore, India',
      established: '2018-03-15',
      registration: 'NGO/2018/001234',
      status: 'verified',
      projectTypes: ['tree-planting', 'education'],
      totalFundsReceived: 2500000,
      treesPlanted: 125000,
      carbonOffset: 5000,
      efficiency: 95,
      activeProjects: 3,
      completedProjects: 8,
      beneficiaries: 15000,
      contact: {
        email: 'contact@greenearthfoundation.org',
        phone: '+91-80-12345678',
        website: 'https://greenearthfoundation.org'
      },
      documents: {
        registration: 'verified',
        tax_exemption: 'verified',
        audit_report: 'verified',
        project_reports: 'verified'
      },
      rating: 4.8,
      lastAudit: '2024-11-15'
    },
    {
      id: '2',
      name: 'Carbon Capture Initiative',
      description: 'Advanced carbon capture and storage solutions for industrial applications',
      location: 'Mumbai, India',
      established: '2020-07-22',
      registration: 'NGO/2020/005678',
      status: 'verified',
      projectTypes: ['carbon-capture', 'renewable-energy'],
      totalFundsReceived: 1800000,
      treesPlanted: 0,
      carbonOffset: 3200,
      efficiency: 88,
      activeProjects: 2,
      completedProjects: 4,
      beneficiaries: 8500,
      contact: {
        email: 'info@carboncapture.org',
        phone: '+91-22-87654321',
        website: 'https://carboncapture.org'
      },
      documents: {
        registration: 'verified',
        tax_exemption: 'verified',
        audit_report: 'pending',
        project_reports: 'verified'
      },
      rating: 4.6,
      lastAudit: '2024-10-20'
    },
    {
      id: '3',
      name: 'Renewable Energy Alliance',
      description: 'Promoting clean energy adoption in rural communities',
      location: 'Chennai, India',
      established: '2019-11-08',
      registration: 'NGO/2019/003456',
      status: 'pending',
      projectTypes: ['renewable-energy', 'education'],
      totalFundsReceived: 1200000,
      treesPlanted: 60000,
      carbonOffset: 2800,
      efficiency: 92,
      activeProjects: 2,
      completedProjects: 3,
      beneficiaries: 12000,
      contact: {
        email: 'contact@renewablealliance.org',
        phone: '+91-44-98765432',
        website: 'https://renewablealliance.org'
      },
      documents: {
        registration: 'verified',
        tax_exemption: 'pending',
        audit_report: 'verified',
        project_reports: 'pending'
      },
      rating: 4.4,
      lastAudit: '2024-09-10'
    },
    {
      id: '4',
      name: 'Ocean Conservation Trust',
      description: 'Marine ecosystem protection and coastal reforestation',
      location: 'Kochi, India',
      established: '2017-05-30',
      registration: 'NGO/2017/007890',
      status: 'suspended',
      projectTypes: ['tree-planting', 'marine-conservation'],
      totalFundsReceived: 900000,
      treesPlanted: 45000,
      carbonOffset: 1800,
      efficiency: 75,
      activeProjects: 1,
      completedProjects: 2,
      beneficiaries: 6500,
      contact: {
        email: 'info@oceanconservation.org',
        phone: '+91-484-11223344',
        website: 'https://oceanconservation.org'
      },
      documents: {
        registration: 'verified',
        tax_exemption: 'expired',
        audit_report: 'overdue',
        project_reports: 'incomplete'
      },
      rating: 3.8,
      lastAudit: '2024-06-15'
    }
  ];

  const filteredNGOs = ngoData.filter(ngo => {
    const matchesStatus = selectedStatus === 'all' || ngo.status === selectedStatus;
    const matchesSearch = ngo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ngo.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'suspended': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'suspended': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getDocumentStatus = (status: string) => {
    switch (status) {
      case 'verified': return 'text-green-600';
      case 'pending': return 'text-yellow-600';
      case 'expired': return 'text-red-600';
      case 'overdue': return 'text-red-600';
      case 'incomplete': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  const totalNGOs = ngoData.length;
  const verifiedNGOs = ngoData.filter(ngo => ngo.status === 'verified').length;
  const pendingNGOs = ngoData.filter(ngo => ngo.status === 'pending').length;
  const totalFunding = ngoData.reduce((sum, ngo) => sum + ngo.totalFundsReceived, 0);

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
              <h1 className="text-3xl font-bold text-gray-900">NGO Management</h1>
              <p className="text-gray-600 mt-2">Manage and monitor NGO partnerships</p>
              <p className="text-sm text-green-600 mt-1">Platform by <strong>Ujwal HM</strong></p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              <Plus className="h-5 w-5" />
              <span>Add NGO</span>
            </motion.button>
          </div>
        </motion.div>

        {/* NGO Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div 
            className="bg-white rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total NGOs</p>
                <p className="text-2xl font-bold text-blue-600">{totalNGOs}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Building className="h-6 w-6 text-blue-600" />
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
                <p className="text-sm font-medium text-gray-600">Verified NGOs</p>
                <p className="text-2xl font-bold text-green-600">{verifiedNGOs}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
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
                <p className="text-sm font-medium text-gray-600">Pending Review</p>
                <p className="text-2xl font-bold text-yellow-600">{pendingNGOs}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600" />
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
                <p className="text-sm font-medium text-gray-600">Total Funding</p>
                <p className="text-2xl font-bold text-purple-600">₹{(totalFunding / 1000000).toFixed(1)}M</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Filters and Search */}
        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search NGOs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <div className="flex space-x-2">
                {['all', 'verified', 'pending', 'suspended'].map((status) => (
                  <motion.button
                    key={status}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedStatus(status as any)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedStatus === status
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* NGO List */}
        <div className="space-y-6">
          {filteredNGOs.map((ngo, index) => (
            <motion.div 
              key={ngo.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Building className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{ngo.name}</h3>
                    <p className="text-gray-600 mt-1">{ngo.description}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <span>📍 {ngo.location}</span>
                      <span>📅 Est. {new Date(ngo.established).getFullYear()}</span>
                      <span>🆔 {ngo.registration}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(ngo.status)}`}>
                    {getStatusIcon(ngo.status)}
                    <span className="text-sm font-medium">{ngo.status.toUpperCase()}</span>
                  </div>
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                    >
                      <Edit className="h-4 w-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </motion.button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <DollarSign className="h-5 w-5 text-green-600" />
                    <span className="font-medium text-green-800">Funding Received</span>
                  </div>
                  <p className="text-2xl font-bold text-green-600">
                    ₹{(ngo.totalFundsReceived / 100000).toFixed(1)}L
                  </p>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <TreePine className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-blue-800">Trees Planted</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">
                    {ngo.treesPlanted > 0 ? (ngo.treesPlanted / 1000).toFixed(0) + 'K' : 'N/A'}
                  </p>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Users className="h-5 w-5 text-purple-600" />
                    <span className="font-medium text-purple-800">Beneficiaries</span>
                  </div>
                  <p className="text-2xl font-bold text-purple-600">
                    {(ngo.beneficiaries / 1000).toFixed(1)}K
                  </p>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-orange-600" />
                    <span className="font-medium text-orange-800">Efficiency</span>
                  </div>
                  <p className="text-2xl font-bold text-orange-600">{ngo.efficiency}%</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Project Types</h4>
                  <div className="flex flex-wrap gap-2">
                    {ngo.projectTypes.map((type, idx) => (
                      <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {type.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Document Status</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(ngo.documents).map(([doc, status]) => (
                      <div key={doc} className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">
                          {doc.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                        </span>
                        <span className={`text-sm font-medium ${getDocumentStatus(status)}`}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <span>⭐ Rating: {ngo.rating}/5</span>
                  <span>📊 Active Projects: {ngo.activeProjects}</span>
                  <span>✅ Completed: {ngo.completedProjects}</span>
                  <span>🔍 Last Audit: {new Date(ngo.lastAudit).toLocaleDateString()}</span>
                </div>
                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium"
                  >
                    View Details
                  </motion.button>
                  {ngo.status === 'pending' && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Approve
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NGOManagement;