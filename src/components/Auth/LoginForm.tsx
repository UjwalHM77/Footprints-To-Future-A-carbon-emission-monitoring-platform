import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Leaf, Mail, Lock, Car, Building, Shield, ChevronRight, Sparkles, Globe, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'vehicle-owner' | 'ngo' | 'admin'>('vehicle-owner');
  const [showQuickLogin, setShowQuickLogin] = useState(false);
  const { login, isLoading } = useApp();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const quickLoginOptions = [
    { 
      role: 'vehicle-owner', 
      email: 'ujwal.hm@vehicle.com', 
      label: 'Vehicle Owner (Ujwal HM)', 
      icon: Car,
      description: 'Monitor your vehicle emissions and carbon footprint',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      role: 'ngo', 
      email: 'ngo@greenfuture.org', 
      label: 'NGO Partner', 
      icon: Building,
      description: 'Manage carbon offset projects and funding',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      role: 'admin', 
      email: 'admin@footprints.com', 
      label: 'System Administrator', 
      icon: Shield,
      description: 'Oversee platform operations and analytics',
      color: 'from-purple-500 to-pink-500'
    },
  ];

  const stats = [
    { icon: Globe, value: '15.4K+', label: 'Vehicles Monitored' },
    { icon: Leaf, value: '245K+', label: 'Trees Planted' },
    { icon: Users, value: '12', label: 'NGO Partners' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-green-400/30 rounded-full"
            animate={{
              y: [-20, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 min-h-screen flex">
        {/* Left Side - Branding & Info */}
        <motion.div 
          className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 text-white"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <div className="flex items-center space-x-4 mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl blur-lg opacity-75"></div>
                <div className="relative bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-2xl">
                  <Leaf className="h-12 w-12 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  Footprints to Future
                </h1>
                <p className="text-xl text-gray-300 mt-2">Carbon Emission Monitoring</p>
              </div>
            </div>

            <div className="space-y-6 mb-12">
              <motion.div
                className="flex items-center space-x-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Real-time Monitoring</h3>
                  <p className="text-gray-400">Track vehicle emissions with blockchain precision</p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center space-x-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Carbon Neutrality</h3>
                  <p className="text-gray-400">Automated NGO funding for tree plantation</p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center space-x-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Blockchain Security</h3>
                  <p className="text-gray-400">Transparent and secure carbon credit transactions</p>
                </div>
              </motion.div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + index * 0.2 }}
                >
                  <div className="flex justify-center mb-2">
                    <stat.icon className="h-8 w-8 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <motion.div 
            className="w-full max-w-md"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Glass Card */}
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
              <motion.div 
                className="text-center mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl mb-4">
                  <Leaf className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
                <p className="text-gray-300">Sign in to monitor your carbon footprint</p>
                <div className="mt-2 text-sm">
                  <span className="text-gray-400">Platform by </span>
                  <span className="text-green-400 font-semibold">Ujwal HM</span>
                </div>
              </motion.div>

              {/* Role Selection */}
              <motion.div 
                className="mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Select Your Role
                </label>
                <div className="grid grid-cols-1 gap-3">
                  {['vehicle-owner', 'ngo', 'admin'].map((role) => {
                    const Icon = role === 'vehicle-owner' ? Car : role === 'ngo' ? Building : Shield;
                    const isSelected = selectedRole === role;
                    return (
                      <motion.button
                        key={role}
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedRole(role as any)}
                        className={`flex items-center space-x-3 p-4 rounded-xl text-left transition-all ${
                          isSelected
                            ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-2 border-green-400/50 text-white'
                            : 'bg-white/5 border-2 border-transparent text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">
                          {role.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </span>
                        {isSelected && <ChevronRight className="h-4 w-4 ml-auto" />}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Login Form */}
              <motion.form 
                onSubmit={handleSubmit} 
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all backdrop-blur-sm"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all backdrop-blur-sm"
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-transparent transition-all disabled:opacity-50 shadow-lg"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Signing in...</span>
                    </div>
                  ) : (
                    'Sign In to Platform'
                  )}
                </motion.button>
              </motion.form>

              {/* Quick Login Toggle */}
              <motion.div 
                className="mt-8 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
              >
                <button
                  type="button"
                  onClick={() => setShowQuickLogin(!showQuickLogin)}
                  className="text-green-400 hover:text-green-300 font-medium text-sm transition-colors"
                >
                  {showQuickLogin ? 'Hide' : 'Show'} Quick Demo Login
                </button>
              </motion.div>

              {/* Quick Login Options */}
              <AnimatePresence>
                {showQuickLogin && (
                  <motion.div 
                    className="mt-6 space-y-3"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {quickLoginOptions.map((option) => {
                      const Icon = option.icon;
                      return (
                        <motion.button
                          key={option.role}
                          whileHover={{ scale: 1.02, x: 5 }}
                          onClick={() => {
                            setEmail(option.email);
                            setPassword('demo123');
                            setSelectedRole(option.role as any);
                          }}
                          className="w-full flex items-center space-x-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/10 hover:border-white/20 text-left"
                        >
                          <div className={`w-10 h-10 bg-gradient-to-r ${option.color} rounded-lg flex items-center justify-center`}>
                            <Icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="text-white font-medium">{option.label}</div>
                            <div className="text-gray-400 text-sm">{option.description}</div>
                          </div>
                          <ChevronRight className="h-5 w-5 text-gray-400" />
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Footer */}
              <motion.div 
                className="mt-8 pt-6 border-t border-white/10 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
              >
                <p className="text-xs text-gray-400 mb-2">
                  🌱 <strong>Revolutionary Carbon Monitoring Platform</strong>
                </p>
                <p className="text-xs text-gray-500">
                  Blockchain-powered • Real-time Analytics • NGO Collaboration
                </p>
                <div className="mt-3 text-xs">
                  <span className="text-gray-500">Developed with ❤️ by </span>
                  <span className="text-green-400 font-semibold">Ujwal HM</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;