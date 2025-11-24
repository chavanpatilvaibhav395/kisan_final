import React from 'react';
import { User, UserRole } from '../types';
import { MOCK_MANDI_PRICES } from '../constants';
import { CloudSun, TrendingUp, TrendingDown, IndianRupee, Sprout, ArrowUpRight } from 'lucide-react';

interface DashboardProps {
  user: User;
  onNavigate: (view: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const isFarmer = user.role === UserRole.FARMER;

  const WeatherWidget = () => (
    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <CloudSun size={100} />
      </div>
      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-1">Today's Weather</p>
            <h3 className="text-3xl font-bold">28°C</h3>
            <p className="text-blue-100">Sunny, Clear Sky</p>
          </div>
          <CloudSun size={40} className="text-blue-100" />
        </div>
        <div className="mt-6 flex space-x-6 text-sm text-blue-100">
          <div>
            <span className="block opacity-70">Humidity</span>
            <span className="font-semibold">65%</span>
          </div>
          <div>
            <span className="block opacity-70">Wind</span>
            <span className="font-semibold">12 km/h</span>
          </div>
          <div>
             <span className="block opacity-70">Rain</span>
             <span className="font-semibold">0%</span>
          </div>
        </div>
      </div>
    </div>
  );

  const MandiTicker = () => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900 flex items-center">
          <TrendingUp className="mr-2 text-agri-600" size={20} />
          Mandi Prices (Live)
        </h3>
        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Updated 2h ago</span>
      </div>
      <div className="space-y-4">
        {MOCK_MANDI_PRICES.slice(0, 4).map((item, idx) => (
          <div key={idx} className="flex items-center justify-between border-b border-gray-50 pb-3 last:border-0 last:pb-0">
            <div>
              <p className="font-medium text-gray-900">{item.crop}</p>
              <p className="text-xs text-gray-500">{item.market}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-gray-900">₹{item.price}/Q</p>
              <p className={`text-xs flex items-center justify-end ${
                item.trend === 'up' ? 'text-green-600' : item.trend === 'down' ? 'text-red-600' : 'text-gray-500'
              }`}>
                {item.trend === 'up' ? <TrendingUp size={12} className="mr-1"/> : item.trend === 'down' ? <TrendingDown size={12} className="mr-1"/> : null}
                {item.trend === 'up' ? '+2.5%' : item.trend === 'down' ? '-1.2%' : 'Stable'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const QuickActions = () => (
    <div className="grid grid-cols-2 gap-4">
      <button 
        onClick={() => onNavigate('agri-ai')}
        className="bg-agri-50 p-4 rounded-2xl border border-agri-100 text-left hover:bg-agri-100 transition-colors group"
      >
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-agri-600 mb-3 shadow-sm group-hover:scale-110 transition-transform">
          <Sprout size={20} />
        </div>
        <h4 className="font-bold text-gray-900">Crop Advisor</h4>
        <p className="text-xs text-gray-500 mt-1">Ask AI about sowing & pests</p>
      </button>

      <button 
        onClick={() => onNavigate('marketplace')}
        className="bg-orange-50 p-4 rounded-2xl border border-orange-100 text-left hover:bg-orange-100 transition-colors group"
      >
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-orange-600 mb-3 shadow-sm group-hover:scale-110 transition-transform">
          <IndianRupee size={20} />
        </div>
        <h4 className="font-bold text-gray-900">Sell Harvest</h4>
        <p className="text-xs text-gray-500 mt-1">List your crops for sale</p>
      </button>
    </div>
  );

  const RetailerStats = () => (
     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
           <p className="text-sm text-gray-500 mb-1">Total Sales (Month)</p>
           <h3 className="text-3xl font-bold text-gray-900">₹45,200</h3>
           <p className="text-sm text-green-600 mt-2 flex items-center">
             <TrendingUp size={14} className="mr-1" /> +12% vs last month
           </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
           <p className="text-sm text-gray-500 mb-1">Active Listings</p>
           <h3 className="text-3xl font-bold text-gray-900">24</h3>
           <p className="text-sm text-gray-600 mt-2">4 low stock alerts</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
           <p className="text-sm text-gray-500 mb-1">Pending Orders</p>
           <h3 className="text-3xl font-bold text-gray-900">8</h3>
           <button className="text-sm text-agri-600 mt-2 font-medium hover:underline">View Orders</button>
        </div>
     </div>
  );

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Namaste, {user.name.split(' ')[0]}!
        </h1>
        <p className="text-gray-500">
          {isFarmer ? "Here's what's happening on your farm today." : "Here's your business overview."}
        </p>
      </header>

      {isFarmer ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <WeatherWidget />
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-900">Sowing Recommendations</h3>
                  <button onClick={() => onNavigate('agri-ai')} className="text-agri-600 text-sm font-medium hover:underline flex items-center">
                    Ask AI <ArrowUpRight size={14} className="ml-1" />
                  </button>
                </div>
                <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-100 mb-2">
                   <h4 className="font-bold text-yellow-800">Wheat (Rabi Season)</h4>
                   <p className="text-sm text-yellow-700 mt-1">Ideal temperature for sowing is 20-25°C. Ensure soil moisture is adequate before sowing.</p>
                </div>
            </div>
          </div>
          <div className="space-y-6">
            <QuickActions />
            <MandiTicker />
          </div>
        </div>
      ) : (
        <div>
          <RetailerStats />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-4">Recent Enquiries</h3>
                <div className="space-y-4">
                   <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                         <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold mr-3">R</div>
                         <div>
                            <p className="text-sm font-medium">Rajesh (Farmer)</p>
                            <p className="text-xs text-gray-500">Asked about NPK Fertilizer</p>
                         </div>
                      </div>
                      <span className="text-xs text-gray-400">10m ago</span>
                   </div>
                   <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                         <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold mr-3">S</div>
                         <div>
                            <p className="text-sm font-medium">Suresh (Farmer)</p>
                            <p className="text-xs text-gray-500">Interested in Seeds</p>
                         </div>
                      </div>
                      <span className="text-xs text-gray-400">1h ago</span>
                   </div>
                </div>
             </div>
             <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col items-center justify-center text-center">
                 <div className="w-16 h-16 bg-agri-100 rounded-full flex items-center justify-center text-agri-600 mb-4">
                    <Sprout size={32} />
                 </div>
                 <h3 className="font-bold text-gray-900 mb-2">Grow Your Business</h3>
                 <p className="text-sm text-gray-500 mb-6">List more products to reach thousands of local farmers.</p>
                 <button onClick={() => onNavigate('marketplace')} className="bg-agri-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-agri-700">
                    Add Product
                 </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};