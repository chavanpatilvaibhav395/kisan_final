import React, { useState } from 'react';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { AgriGenius } from './pages/AgriGenius';
import { Marketplace } from './pages/Marketplace';
import { Utilities } from './pages/Utilities';
import { Layout } from './components/Layout';
import { User, UserRole } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState('dashboard');

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    // Set default view based on role
    if (loggedInUser.role === UserRole.CONSUMER) {
      setCurrentView('marketplace');
    } else {
      setCurrentView('dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('dashboard');
  };

  const renderContent = () => {
    if (!user) return <Auth onLogin={handleLogin} />;

    switch (currentView) {
      case 'dashboard':
      case 'retailer-dash':
        return <Dashboard user={user} onNavigate={setCurrentView} />;
      case 'agri-ai':
        return <AgriGenius />;
      case 'marketplace':
        return <Marketplace />;
      case 'utilities':
      case 'tools':
        return <Utilities />;
      default:
        return <Dashboard user={user} onNavigate={setCurrentView} />;
    }
  };

  return (
    <Layout 
      user={user} 
      currentView={currentView} 
      setCurrentView={setCurrentView} 
      onLogout={handleLogout}
    >
      {renderContent()}
    </Layout>
  );
}