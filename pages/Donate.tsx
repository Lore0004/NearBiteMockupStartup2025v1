import React from 'react';
import { MOCK_DONATIONS } from '../services/mockData';
import { Heart, Dog, Users, ArrowRight } from 'lucide-react';

const Donate: React.FC = () => {
  const handleDonate = (name: string) => {
    alert(`Thank you for choosing to support ${name}! Payment flow would open here.`);
  };

  return (
    <div className="pb-24 pt-6 px-4 max-w-lg mx-auto min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Share the Love</h1>
        <p className="text-slate-500 text-sm">
          "If you can't feed a hundred people, then feed just one." - Mother Teresa
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-8">
        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex flex-col items-center text-center">
          <div className="bg-orange-100 p-3 rounded-full text-orange-600 mb-2">
            <Users size={24} />
          </div>
          <h3 className="font-bold text-slate-800 text-sm">Feed People</h3>
          <p className="text-[10px] text-slate-500 mt-1">Provide meals for the homeless</p>
        </div>
        <div className="bg-sky-50 p-4 rounded-xl border border-sky-100 flex flex-col items-center text-center">
          <div className="bg-sky-100 p-3 rounded-full text-sky-600 mb-2">
            <Dog size={24} />
          </div>
          <h3 className="font-bold text-slate-800 text-sm">Feed Animals</h3>
          <p className="text-[10px] text-slate-500 mt-1">Support local shelters</p>
        </div>
      </div>

      <h2 className="font-bold text-slate-800 mb-4">Active Campaigns</h2>
      
      <div className="space-y-4">
        {MOCK_DONATIONS.map((target) => {
          const progress = Math.round((target.currentAmount / target.targetAmount) * 100);
          
          return (
            <div key={target.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="h-32 w-full relative">
                <img src={target.imageUrl} alt={target.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-md">
                  {target.category}
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-800">{target.name}</h3>
                </div>
                <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                  {target.description}
                </p>

                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-semibold text-emerald-600">{progress}% Funded</span>
                    <span className="text-slate-400">{target.currentAmount} / {target.targetAmount} Meals</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div 
                      className="bg-emerald-500 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <button 
                  onClick={() => handleDonate(target.name)}
                  className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                  <Heart size={16} className="fill-red-500 text-red-500" />
                  Donate RM 10 (1 Meal)
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Proof of impact */}
      <div className="mt-8 bg-emerald-50 rounded-xl p-4 border border-emerald-100">
        <div className="flex gap-3">
          <div className="bg-white p-2 rounded-lg shadow-sm h-fit">
            <Heart size={20} className="text-emerald-600" />
          </div>
          <div>
            <h4 className="font-bold text-emerald-900 text-sm">Transparency Promise</h4>
            <p className="text-xs text-emerald-700 mt-1">
              100% of your donation goes to the food cost. We partner directly with registered NGOs and provide photo proof of delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;