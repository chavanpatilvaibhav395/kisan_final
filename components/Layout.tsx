import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Sprout, 
  Wrench, 
  Menu, 
  X, 
  LogOut,
  User as UserIcon
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  currentView: string;
  setCurrentView: (view: string) => void;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, currentView, setCurrentView, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!user) return <>{children}</>;

  const getNavItems = () => {
    const common = [
      { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
      { id: 'utilities', label: 'Utilities', icon: Wrench },
    ];

    if (user.role === UserRole.FARMER) {
      return [
        { id: 'dashboard', label: 'My Farm', icon: LayoutDashboard },
        { id: 'agri-ai', label: 'Agri Genius', icon: Sprout },
        ...common
      ];
    }

    if (user.role === UserRole.RETAILER) {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        ...common,
      ];
    }

    // Consumer
    return [
       { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
    ];
  };

  const navItems = getNavItems();

  const NavLink = ({ item, isMobile = false }: { item: any, isMobile?: boolean }) => (
    <button
      onClick={() => {
        setCurrentView(item.id);
        if (isMobile) setIsMobileMenuOpen(false);
      }}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
        currentView === item.id 
          ? 'bg-agri-100 text-agri-800' 
          : 'text-gray-600 hover:bg-gray-50 hover:text-agri-600'
      }`}
    >
      <item.icon className="w-5 h-5 mr-3" />
      {item.label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b p-4 flex justify-between items-center sticky top-0 z-20 shadow-sm">
        <div className="flex items-center space-x-2">
           <div className="bg-agri-600 p-1.5 rounded text-white">
             <Sprout size={20} />
           </div>
           <span className="font-bold text-xl text-agri-900">KisanMitr</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-600">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-10 bg-white pt-20 px-4 space-y-2 overflow-y-auto">
           {navItems.map(item => <NavLink key={item.id} item={item} isMobile />)}
           <div className="border-t my-4 pt-4">
             <div className="flex items-center px-4 mb-4">
                <div className="w-8 h-8 bg-agri-200 rounded-full flex items-center justify-center text-agri-800 font-bold mr-3">
                  {user.name[0]}
                </div>
                <div>
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{user.role.toLowerCase()}</p>
                </div>
             </div>
             <button onClick={onLogout} className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg">
               <LogOut className="w-5 h-5 mr-3" />
               Logout
             </button>
           </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r h-screen sticky top-0 shadow-sm">
        <div className="p-6 flex items-center space-x-2">
          <div className="bg-agri-600 p-2 rounded text-white">
            <Sprout size={24} />
          </div>
          <span className="font-bold text-2xl text-agri-900">KisanMitr</span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map(item => <NavLink key={item.id} item={item} />)}
        </nav>

        <div className="p-4 border-t bg-gray-50">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-agri-200 rounded-full flex items-center justify-center text-agri-800 font-bold text-lg mr-3">
              {user.name[0]}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">{user.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user.role.toLowerCase()}</p>
            </div>
          </div>
          <button onClick={onLogout} className="flex items-center w-full px-2 py-2 text-sm text-red-600 hover:bg-red-50 rounded hover:text-red-700 transition-colors">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-[calc(100vh-65px)] md:h-screen p-4 md:p-8 w-full bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};