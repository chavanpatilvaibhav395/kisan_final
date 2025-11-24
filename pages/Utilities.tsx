import React, { useState } from 'react';
import { MOCK_SCHEMES, MOCK_TRANSPORT } from '../constants';
import { Truck, BookOpen, Phone, ExternalLink, HeartHandshake } from 'lucide-react';
import { Button } from '../components/Button';

export const Utilities: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'transport' | 'schemes' | 'helpline'>('transport');

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Utilities & Services</h1>
      
      {/* Tabs */}
      <div className="flex space-x-1 bg-white p-1 rounded-xl shadow-sm border border-gray-200 mb-8">
         <button 
           onClick={() => setActiveTab('transport')}
           className={`flex-1 flex items-center justify-center py-2.5 text-sm font-medium rounded-lg transition-colors ${
             activeTab === 'transport' ? 'bg-agri-100 text-agri-800' : 'text-gray-600 hover:bg-gray-50'
           }`}
         >
           <Truck size={18} className="mr-2" /> Transport
         </button>
         <button 
           onClick={() => setActiveTab('schemes')}
           className={`flex-1 flex items-center justify-center py-2.5 text-sm font-medium rounded-lg transition-colors ${
             activeTab === 'schemes' ? 'bg-agri-100 text-agri-800' : 'text-gray-600 hover:bg-gray-50'
           }`}
         >
           <BookOpen size={18} className="mr-2" /> Schemes
         </button>
         <button 
           onClick={() => setActiveTab('helpline')}
           className={`flex-1 flex items-center justify-center py-2.5 text-sm font-medium rounded-lg transition-colors ${
             activeTab === 'helpline' ? 'bg-agri-100 text-agri-800' : 'text-gray-600 hover:bg-gray-50'
           }`}
         >
           <Phone size={18} className="mr-2" /> Helpline
         </button>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeTab === 'transport' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MOCK_TRANSPORT.map(t => (
               <div key={t.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                     <div>
                        <h3 className="font-bold text-gray-900 text-lg">{t.name}</h3>
                        <div className="inline-block bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded mt-1 font-medium">{t.type}</div>
                     </div>
                     <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                        {t.rate}
                     </div>
                  </div>
                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                     <span className="text-gray-500 text-sm">{t.location}</span>
                     <Button size="sm">
                        <Phone size={16} className="mr-2" /> Call Now
                     </Button>
                  </div>
               </div>
            ))}
            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
               <Truck size={32} className="text-gray-400 mb-2" />
               <p className="text-gray-500">Need more vehicles?</p>
               <button className="text-agri-600 font-medium hover:underline">View All Providers</button>
            </div>
          </div>
        )}

        {activeTab === 'schemes' && (
          <div className="space-y-4">
            {MOCK_SCHEMES.map(scheme => (
               <div key={scheme.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                  <div className="flex justify-between items-start">
                     <h3 className="font-bold text-gray-900 text-lg">{scheme.title}</h3>
                     <a href="#" className="text-agri-600 hover:bg-agri-50 p-2 rounded-full">
                        <ExternalLink size={20} />
                     </a>
                  </div>
                  <p className="text-gray-600 mt-2 mb-4">{scheme.description}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl">
                     <div>
                        <span className="text-xs text-gray-400 uppercase tracking-wide font-bold">Eligibility</span>
                        <p className="font-medium text-gray-800">{scheme.eligibility}</p>
                     </div>
                     <div>
                        <span className="text-xs text-gray-400 uppercase tracking-wide font-bold">Benefit</span>
                        <p className="font-medium text-green-700">{scheme.benefit}</p>
                     </div>
                  </div>
               </div>
            ))}
          </div>
        )}

        {activeTab === 'helpline' && (
           <div className="space-y-6">
              <div className="bg-gradient-to-r from-teal-500 to-emerald-600 text-white p-8 rounded-3xl shadow-lg text-center">
                 <HeartHandshake size={64} className="mx-auto mb-4 opacity-90" />
                 <h2 className="text-3xl font-bold mb-2">You are not alone.</h2>
                 <p className="text-teal-100 mb-8 max-w-lg mx-auto">Farming can be stressful. If you are feeling overwhelmed, anxious, or just need someone to talk to, we are here for you.</p>
                 <a href="tel:1800-599-0019" className="inline-flex items-center bg-white text-teal-700 px-8 py-4 rounded-full font-bold text-xl hover:bg-teal-50 transition-colors shadow-md">
                    <Phone className="mr-3" />
                    Call 1800-599-0019
                 </a>
                 <p className="mt-4 text-sm opacity-80">Government Mental Health Rehabilitation Helpline (Kiran)</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <div className="bg-white p-5 rounded-2xl border border-gray-200">
                    <h4 className="font-bold text-gray-900 mb-2">Stress Management</h4>
                    <p className="text-sm text-gray-500">Simple breathing exercises and routines to reduce daily stress.</p>
                 </div>
                 <div className="bg-white p-5 rounded-2xl border border-gray-200">
                    <h4 className="font-bold text-gray-900 mb-2">Financial Advice</h4>
                    <p className="text-sm text-gray-500">Connect with counselors for debt management and planning.</p>
                 </div>
                 <div className="bg-white p-5 rounded-2xl border border-gray-200">
                    <h4 className="font-bold text-gray-900 mb-2">Community Groups</h4>
                    <p className="text-sm text-gray-500">Join local farmer support groups in your district.</p>
                 </div>
              </div>
           </div>
        )}
      </div>
    </div>
  );
};