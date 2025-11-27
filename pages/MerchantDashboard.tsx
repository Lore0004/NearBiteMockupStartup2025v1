import React from 'react';
import { Plus, Package, Clock, DollarSign, TrendingUp, Users } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', sales: 120 },
  { name: 'Tue', sales: 180 },
  { name: 'Wed', sales: 140 },
  { name: 'Thu', sales: 250 },
  { name: 'Fri', sales: 300 },
  { name: 'Sat', sales: 280 },
  { name: 'Sun', sales: 350 },
];

const MerchantDashboard: React.FC = () => {
  return (
    <div className="pb-24 pt-6 px-4 max-w-lg mx-auto min-h-screen bg-slate-50">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Hello, Mr. Tan 👋</h1>
          <p className="text-xs text-slate-500">Bread & Butter Bakery</p>
        </div>
        <button className="bg-emerald-600 text-white text-sm font-bold px-4 py-2 rounded-lg shadow-md flex items-center gap-2 active:scale-95 transition-transform">
          <Plus size={16} /> New Deal
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-2 text-slate-500">
             <DollarSign size={16} />
             <span className="text-xs font-medium">Revenue (Week)</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">RM 450</p>
          <p className="text-[10px] text-emerald-600 flex items-center gap-1 mt-1">
             <TrendingUp size={10} /> +12% vs last week
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-2 text-slate-500">
             <Package size={16} />
             <span className="text-xs font-medium">Saved Items</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">42</p>
          <p className="text-[10px] text-emerald-600 mt-1">
             ~ 20kg CO2 saved
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-6">
        <h3 className="text-sm font-bold text-slate-800 mb-4">Revenue Trend</h3>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip />
              <Area type="monotone" dataKey="sales" stroke="#059669" fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Active Listings */}
      <div>
        <h3 className="text-sm font-bold text-slate-800 mb-3">Active Listings</h3>
        
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-3 flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="bg-orange-100 p-2.5 rounded-lg text-orange-600">
                    <Package size={20} />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-slate-800">Surprise Pastry Bag</h4>
                    <p className="text-[10px] text-slate-500">RM 8.50 • 4 items left</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">Active</span>
                <Clock size={16} className="text-slate-400" />
            </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center opacity-60">
            <div className="flex items-center gap-3">
                <div className="bg-slate-100 p-2.5 rounded-lg text-slate-500">
                    <Package size={20} />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-slate-800">Sourdough Loaf</h4>
                    <p className="text-[10px] text-slate-500">RM 6.00 • 0 items left</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-slate-500 bg-slate-200 px-2 py-1 rounded-md">Sold Out</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MerchantDashboard;