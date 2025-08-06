import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  Building, 
  Handshake, 
  Users, 
  Globe,
  TrendingUp,
  Calendar,
  MapPin,
  Award,
  Plus,
  Mail,
  Phone,
  ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';

const Partnerships: React.FC = () => {
  const { ngos } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'ngo' | 'corporate' | 'government'>('all');

  const partnerships = [
    {
      id: '1',
      name: 'Green Earth Foundation',
      type: 'ngo',
      category: 'Environmental NGO',
      description: 'Leading reforestation and biodiversity conservation efforts across India',
      location: 'Bangalore, India',
      established: '2018-03-15',
      partnership_since: '2024-01-15',
      projects: 3,
      funding_received: 2500000,
      trees_planted: 125000,
      co2_offset: 5000,
      contact: {
        email: 'contact@greenearthfoundation.org',
        phone: '+91-80-12345678',
        website: 'https://greenearthfoundation.org'
      },
      logo: 'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'active',
      rating: 4.8,
      specializations: ['Reforestation', 'Biodiversity', 'Community Engagement']
    },
    {
      id: '2',
      name: 'TechCorp Solutions',
      type: 'corporate',
      category: 'Technology Partner',
      description: 'Providing blockchain infrastructure and carbon tracking technology',
      location: 'Mumbai, India',
      established: '2015-06-20',
      partnership_since: '2024-02-01',
      projects: 2,
      funding_received: 0,
      trees_planted: 0,
      co2_offset: 0,
      investment: 1500000,
      contact: {
        email: 'partnerships@techcorp.com',
        phone: '+91-22-87654321',
        website: 'https://techcorp.com'
      },
      logo: 'https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'active',
      rating: 4.6,
      specializations: ['Blockchain', 'IoT', 'Data Analytics']
    },
    {
      id: '3',
      name: 'Ministry of Environment',
      type: 'government',
      category: 'Government Agency',
      description: 'Policy support and regulatory framework for carbon emission monitoring',
      location: 'New Delhi, India',
      established: '1985-01-01',
      partnership_since: '2024-03-10',
      projects: 1,
      funding_received: 0,
      trees_planted: 0,
      co2_offset: 0,
      grants_provided: 5000000,
      contact: {
        email: 'partnerships@moef.gov.in',
        phone: '+91-11-23456789',
        website: 'https://moef.gov.in'
      },
      logo: 'https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'active',
      rating: 4.9,
      specializations: ['Policy Framework', 'Regulatory Support', 'Funding']
    },
    {
      id: '4',
      name: 'Renewable Energy Alliance',
      type: 'ngo',
      category: 'Clean Energy NGO',
      description: 'Promoting renewable energy adoption in rural and urban communities',
      location: 'Chennai, India',
      established: '2019-08-12',
      partnership_since: '2024-01-20',
      projects: 2,
      funding_received: 1800000,
      trees_planted: 0,
      co2_offset: 3200,
      contact: {
        email: 'info@renewablealliance.org',
        phone: '+91-44-98765432',
        website: 'https://renewablealliance.org'
      },
      logo: 'https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'active',
      rating: 4.7,
      specializations: ['Solar Energy', 'Wind Power', 'Energy Storage']
    },
    {
      id: '5',
      name: 'EcoFleet Logistics',
      type: 'corporate',
      category: 'Transportation Partner',
      description: 'Fleet management company committed to carbon neutrality',
      location: 'Pune, India',
      established: '2020-04-05',
      partnership_since: '2024-04-15',
      projects: 1,
      funding_received: 0,
      trees_planted: 0,
      co2_offset: 0,
      vehicles_monitored: 2500,
      contact: {
        email: 'sustainability@ecofleet.com',
        phone: '+91-20-11223344',
        website: 'https://ecofleet.com'
      },
      logo: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=100',
      status: 'active',
      rating: 4.5,
      specializations: ['Fleet Management', 'Electric Vehicles', 'Logistics']
    }
  ];

  const filteredPartnerships = selectedCategory === 'all' 
    ? partnerships 
    : partnerships.filter(p => p.type === selectedCategory);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'ngo': return 'text-green-600 bg-green-100';
      case 'corporate': return 'text-blue-600 bg-blue-100';
      case 'government': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'ngo': return Building;
      case 'corporate': return Globe;
      case 'government': return Award;
      default: return Building;
    }
  };

  const partnershipStats = [
    {
      title: 'Total Partners',
      value: partnerships.length,
      icon: Handshake,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Active Projects',
      value: partnerships.reduce((sum, p) => sum + p.projects, 0),
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Total Funding',
      value: `₹${(partnerships.reduce((sum, p) => sum + (p.funding_received || 0), 0) / 1000000).toFixed(1)}M`,
      icon: Building,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Combined Impact',
      value: `${(partnerships.reduce((sum, p) => sum + p.co2_offset, 0) / 1000).toFixed(1)}K tons`,
      icon: Globe,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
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
              <h1 className="text-3xl font-bold text-gray-900">Strategic Partnerships</h1>
              <p className="text-gray-600 mt-2">Collaborating for a sustainable future</p>
              <p className="text-sm text-green-600 mt-1">Platform by <strong>Ujwal HM</strong></p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              <Plus className="h-5 w-5" />
              <span>New Partnership</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Partnership Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {partnershipStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={stat.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Category Filter */}
        <motion.div 
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center space-x-4">
            <span className="font-medium text-gray-700">Filter by Type:</span>
            <div className="flex space-x-2">
              {['all', 'ngo', 'corporate', 'government'].map((category) => (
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
                  {category === 'all' ? 'All Partners' : 
                   category === 'ngo' ? 'NGOs' :
                   category === 'corporate' ? 'Corporate' : 'Government'}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Partnerships Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPartnerships.map((partner, index) => {
            const TypeIcon = getTypeIcon(partner.type);
            
            return (
              <motion.div 
                key={partner.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={partner.logo} 
                        alt={partner.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{partner.name}</h3>
                        <p className="text-sm text-gray-600">{partner.category}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-500">{partner.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(partner.type)}`}>
                        {partner.type.toUpperCase()}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Award className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm font-medium text-gray-700">{partner.rating}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{partner.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-1">
                        <Calendar className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-gray-700">Partnership Since</span>
                      </div>
                      <p className="text-sm text-gray-900">
                        {new Date(partner.partnership_since).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-1">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-700">Active Projects</span>
                      </div>
                      <p className="text-sm text-gray-900">{partner.projects}</p>
                    </div>
                  </div>

                  {/* Impact Metrics */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {partner.funding_received > 0 && (
                      <div className="text-center p-2 bg-green-50 rounded-lg">
                        <p className="text-lg font-bold text-green-600">
                          ₹{(partner.funding_received / 100000).toFixed(1)}L
                        </p>
                        <p className="text-xs text-green-700">Funding</p>
                      </div>
                    )}
                    {partner.trees_planted > 0 && (
                      <div className="text-center p-2 bg-green-50 rounded-lg">
                        <p className="text-lg font-bold text-green-600">
                          {(partner.trees_planted / 1000).toFixed(0)}K
                        </p>
                        <p className="text-xs text-green-700">Trees</p>
                      </div>
                    )}
                    {partner.co2_offset > 0 && (
                      <div className="text-center p-2 bg-blue-50 rounded-lg">
                        <p className="text-lg font-bold text-blue-600">
                          {partner.co2_offset}
                        </p>
                        <p className="text-xs text-blue-700">CO₂ Tons</p>
                      </div>
                    )}
                    {partner.investment && (
                      <div className="text-center p-2 bg-purple-50 rounded-lg">
                        <p className="text-lg font-bold text-purple-600">
                          ₹{(partner.investment / 100000).toFixed(1)}L
                        </p>
                        <p className="text-xs text-purple-700">Investment</p>
                      </div>
                    )}
                    {partner.grants_provided && (
                      <div className="text-center p-2 bg-orange-50 rounded-lg">
                        <p className="text-lg font-bold text-orange-600">
                          ₹{(partner.grants_provided / 1000000).toFixed(1)}M
                        </p>
                        <p className="text-xs text-orange-700">Grants</p>
                      </div>
                    )}
                    {partner.vehicles_monitored && (
                      <div className="text-center p-2 bg-blue-50 rounded-lg">
                        <p className="text-lg font-bold text-blue-600">
                          {partner.vehicles_monitored}
                        </p>
                        <p className="text-xs text-blue-700">Vehicles</p>
                      </div>
                    )}
                  </div>

                  {/* Specializations */}
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Specializations</h4>
                    <div className="flex flex-wrap gap-2">
                      {partner.specializations.map((spec, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-4">
                        <a 
                          href={`mailto:${partner.contact.email}`}
                          className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
                        >
                          <Mail className="h-4 w-4" />
                          <span className="text-sm">Email</span>
                        </a>
                        <a 
                          href={`tel:${partner.contact.phone}`}
                          className="flex items-center space-x-1 text-green-600 hover:text-green-700"
                        >
                          <Phone className="h-4 w-4" />
                          <span className="text-sm">Call</span>
                        </a>
                        <a 
                          href={partner.contact.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1 text-purple-600 hover:text-purple-700"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span className="text-sm">Website</span>
                        </a>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                      >
                        View Details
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

export default Partnerships;