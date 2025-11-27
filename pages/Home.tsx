import React, { useState } from 'react';
import { MOCK_DEALS } from '../services/mockData';
import DealCard from '../components/DealCard';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import { Deal } from '../types';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();
  const categories = ['All', 'Meals', 'Pastry', 'Grocery'];

  const filteredDeals = filter === 'All' 
    ? MOCK_DEALS 
    : MOCK_DEALS.filter(d => d.tags?.includes(filter) || (filter === 'Meals' && d.storeName.includes('Nasi')));

  const handleDealClick = (deal: Deal) => {
    navigate(`/deal/${deal.id}`);
  };

  return (
    <div className="pb-24 pt-4 px-4 max-w-lg mx-auto min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-slate-500 text-xs font-medium">Current Location</p>
            <div className="flex items-center gap-1 text-emerald-700 font-bold">
              <MapPin size={16} fill="currentColor" className="text-emerald-700" />
              <span>Monash University</span>
            </div>
          </div>
          <div className="h-8 w-8 bg-slate-200 rounded-full overflow-hidden border-2 border-white shadow-sm">
             <img src="https://picsum.photos/100/100" alt="Profile" />
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search for croissants, nasi lemak..." 
            className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          />
          <button className="absolute right-2 top-2 p-1 bg-slate-100 rounded-lg text-slate-500 hover:text-emerald-600">
            <SlidersHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Hero / Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 rounded-2xl p-4 text-white shadow-lg mb-6 relative overflow-hidden">
        <div className="relative z-10 w-2/3">
          <h2 className="font-bold text-lg mb-1">Save 50% on dinner?</h2>
          <p className="text-xs text-emerald-100 mb-3">Grab a surprise bag from Nasi Kandar Pelita before 10 PM.</p>
          <button className="bg-white text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm active:scale-95 transition-transform">
            Browse Deals
          </button>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=300" 
          alt="Food" 
          className="absolute -right-4 -bottom-4 w-32 h-32 rounded-full object-cover border-4 border-white/20"
        />
      </div>

      {/* Categories */}
      <div className="mb-6">
        <h3 className="font-bold text-slate-800 mb-3">Categories</h3>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                filter === cat 
                  ? 'bg-slate-800 text-white' 
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Deals Grid */}
      <div>
        <div className="flex justify-between items-end mb-4">
          <h3 className="font-bold text-slate-800">Near You</h3>
          <span className="text-xs text-emerald-600 font-medium">See all</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {filteredDeals.map(deal => (
            <DealCard key={deal.id} deal={deal} onPress={() => handleDealClick(deal)} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;