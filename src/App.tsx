import React, { useState } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import LoginForm from './components/Auth/LoginForm';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import MainDashboard from './components/Dashboard/MainDashboard';
import VehicleManagement from './components/Vehicles/VehicleManagement';
import CarbonTransactions from './components/Transactions/CarbonTransactions';
import EmissionTracking from './components/Emissions/EmissionTracking';
import CarbonOffset from './components/Offset/CarbonOffset';
import Analytics from './components/Analytics/Analytics';
import NGOProjects from './components/NGO/NGOProjects';
import FundingReceived from './components/Funding/FundingReceived';
import ImpactReport from './components/Impact/ImpactReport';
import Partnerships from './components/Partnerships/Partnerships';
import NGOManagement from './components/Admin/NGOManagement';
import Settings from './components/Settings/Settings';

function MainApp() {
  const { user, isLoading } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading Footprints to Future...</p>
          <p className="text-sm text-green-600 mt-2">Platform by Ujwal HM</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <MainDashboard />;
      case 'vehicles':
        return <VehicleManagement />;
      case 'transactions':
        return <CarbonTransactions />;
      case 'emissions':
        return <EmissionTracking />;
      case 'offset':
        return <CarbonOffset />;
      case 'analytics':
        return <Analytics />;
      case 'projects':
        return <NGOProjects />;
      case 'funding':
        return <FundingReceived />;
      case 'impact':
        return <ImpactReport />;
      case 'partnerships':
        return <Partnerships />;
      case 'ngos':
        return <NGOManagement />;
      case 'settings':
        return <Settings />;
      default:
        return <MainDashboard />;
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="flex-1 flex">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}

export default App;