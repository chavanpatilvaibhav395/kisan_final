import React, { useState } from 'react';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';
import { Button } from '../components/Button';
import { Search, Filter, ShoppingCart, MessageCircle, Star } from 'lucide-react';

export const Marketplace: React.FC = () => {
  const [filter, setFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesFilter = filter === 'ALL' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const categories = [
    { id: 'ALL', label: 'All' },
    { id: 'SEEDS', label: 'Seeds' },
    { id: 'FERTILIZER', label: 'Fertilizers' },
    { id: 'TOOLS', label: 'Tools' },
    { id: 'CROP', label: 'Crops' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Marketplace</h1>
        <div className="flex gap-2">
            <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
                <input 
                    type="text" 
                    placeholder="Search products..." 
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-agri-500 outline-none w-full md:w-64"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Filter size={20} className="text-gray-600" />
            </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              filter === cat.id 
                ? 'bg-agri-600 text-white' 
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group">
            <div className="h-48 overflow-hidden bg-gray-100 relative">
               <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
               <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-md text-xs font-bold shadow-sm">
                 {product.category}
               </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                 <h3 className="font-bold text-gray-900 line-clamp-1">{product.name}</h3>
                 <div className="flex items-center text-xs font-bold text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded">
                    <Star size={10} className="fill-current mr-1" />
                    {product.rating}
                 </div>
              </div>
              <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>
              
              <div className="flex items-center justify-between mt-auto">
                 <div>
                    <span className="text-lg font-bold text-agri-700">₹{product.price}</span>
                    <span className="text-xs text-gray-400 ml-1">/{product.unit}</span>
                 </div>
              </div>
              
              <div className="mt-4 flex gap-2">
                 <Button variant="outline" size="sm" className="flex-1">
                    <MessageCircle size={16} className="mr-2" /> Chat
                 </Button>
                 <Button size="sm" className="flex-1">
                    Buy Now
                 </Button>
              </div>
              
              <div className="mt-3 pt-3 border-t border-gray-50 text-xs text-gray-400">
                 Sold by <span className="text-gray-600 font-medium">{product.sellerName}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
           <ShoppingCart size={48} className="mx-auto text-gray-300 mb-4" />
           <p className="text-gray-500">No products found for this category.</p>
        </div>
      )}
    </div>
  );
};