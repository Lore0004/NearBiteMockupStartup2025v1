import React from 'react';
import { Settings, Award, Leaf, Wallet } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div className="pb-24 pt-6 px-4 max-w-lg mx-auto min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-800">My Impact</h1>
        <button className="p-2 text-slate-400 hover:text-slate-600">
          <Settings size={20} />
        </button>
      </div>

      <div className="flex items-center gap-4 mb-8">
        <img 
          src="https://picsum.photos/100/100" 
          alt="Profile" 
          className="w-16 h-16 rounded-full border-2 border-emerald-500 p-0.5"
        />
        <div>
          <h2 className="font-bold text-lg text-slate-800">Aisyah</h2>
          <p className="text-xs text-slate-500">Student • Monash University</p>
        </div>
      </div>

      {/* Impact Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-emerald-50 p-4 rounded-2xl flex flex-col justify-between h-32">
          <div className="bg-white w-8 h-8 rounded-full flex items-center justify-center shadow-sm">
             <Wallet size={16} className="text-emerald-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-800">RM 145</p>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">Money Saved</p>
          </div>
        </div>
        
        <div className="bg-orange-50 p-4 rounded-2xl flex flex-col justify-between h-32">
          <div className="bg-white w-8 h-8 rounded-full flex items-center justify-center shadow-sm">
             <Leaf size={16} className="text-orange-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-800">12 kg</p>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">CO2 Avoided</p>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div>
        <h3 className="font-bold text-slate-800 mb-4">Recent Saves</h3>
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="flex gap-4 items-center bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
              <div className="w-12 h-12 bg-slate-200 rounded-lg overflow-hidden">
                <img src={`https://picsum.photos/200?random=${i+10}`} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-slate-800">Bread & Butter Bakery</h4>
                <p className="text-[10px] text-slate-500">Surprise Bag • Yesterday</p>
              </div>
              <div className="text-emerald-600 font-bold text-sm">
                RM 8.50
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievement */}
      <div className="mt-8 bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-5 text-white flex items-center gap-4">
         <div className="bg-white/10 p-3 rounded-full">
            <Award size={24} className="text-yellow-400" />
         </div>
         <div>
            <h4 className="font-bold text-sm">Waste Warrior Level 2</h4>
            <p className="text-xs text-slate-300 mt-1">Save 3 more meals to reach Level 3!</p>
            <div className="w-full bg-white/20 h-1.5 rounded-full mt-2">
                <div className="bg-yellow-400 h-1.5 rounded-full w-2/3"></div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Profile;