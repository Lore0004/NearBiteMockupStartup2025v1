import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, MapPin, Clock, Home } from 'lucide-react';
import { Deal } from '../types';

interface LocationState {
    deal: Deal;
    quantity: number;
    total: number;
    saved: number;
}

const OrderSuccess: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!state) {
      navigate('/');
      return null;
  }

  const { deal, total, saved } = state;
  const pickupCode = Math.random().toString(36).substring(2, 8).toUpperCase();

  return (
    <div className="min-h-screen bg-emerald-600 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Confetti / Decoration Background (Simplified CSS) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
         <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full blur-3xl"></div>
         <div className="absolute bottom-20 right-10 w-32 h-32 bg-yellow-300 rounded-full blur-3xl"></div>
      </div>

      <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl relative z-10 animate-in fade-in zoom-in duration-500">
        
        <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4 text-emerald-600 ring-4 ring-emerald-50">
                <Check size={32} strokeWidth={3} />
            </div>
            <h1 className="text-2xl font-bold text-slate-800 text-center">Order Confirmed!</h1>
            <p className="text-slate-500 text-sm mt-1">Thank you for saving food.</p>
        </div>

        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-4 mb-6 text-center">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Pickup Code</p>
            <p className="text-4xl font-mono font-bold text-slate-800 tracking-wider">{pickupCode}</p>
            <p className="text-[10px] text-slate-400 mt-2">Show this code to the merchant</p>
        </div>

        <div className="space-y-4 mb-8">
            <div className="flex items-start gap-3">
                <div className="bg-slate-100 p-2 rounded-lg">
                    <Clock size={20} className="text-slate-600" />
                </div>
                <div>
                    <p className="text-xs text-slate-500 font-medium">Pickup Time</p>
                    <p className="text-sm font-bold text-slate-800">{deal.pickupTime}</p>
                </div>
            </div>
            <div className="flex items-start gap-3">
                <div className="bg-slate-100 p-2 rounded-lg">
                    <MapPin size={20} className="text-slate-600" />
                </div>
                <div>
                    <p className="text-xs text-slate-500 font-medium">Location</p>
                    <p className="text-sm font-bold text-slate-800">{deal.storeName}</p>
                </div>
            </div>
        </div>

        <div className="bg-emerald-50 rounded-xl p-4 mb-6 border border-emerald-100">
            <p className="text-center text-emerald-800 text-sm font-medium">
                You saved <span className="font-bold">RM {saved.toFixed(2)}</span> and prevented <span className="font-bold">~0.5 kg</span> of CO2! 🌱
            </p>
        </div>

        <button 
            onClick={() => navigate('/')}
            className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
            <Home size={18} />
            Back to Home
        </button>

      </div>
    </div>
  );
};

export default OrderSuccess;