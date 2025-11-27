import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

const Explore: React.FC = () => {
  // Since we can't use real Google Maps, we create a stylized placeholder
  return (
    <div className="h-screen w-full relative bg-slate-100 flex flex-col">
      {/* Fake Map Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="w-full h-full bg-[#e5e7eb] relative opacity-50">
          {/* Creating some CSS grid lines to look like streets */}
          <div className="absolute top-[20%] left-0 w-full h-4 bg-white transform -rotate-3"></div>
          <div className="absolute top-[60%] left-0 w-full h-6 bg-white transform rotate-2"></div>
          <div className="absolute top-0 left-[30%] h-full w-4 bg-white"></div>
          <div className="absolute top-0 left-[70%] h-full w-5 bg-white"></div>
          
          {/* Map Pins */}
          <div className="absolute top-[25%] left-[35%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
             <div className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-1 shadow-md whitespace-nowrap">RM 8.50</div>
             <MapPin size={32} className="text-emerald-600 fill-white drop-shadow-md" />
          </div>

          <div className="absolute top-[65%] left-[65%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
             <div className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-1 shadow-md whitespace-nowrap">RM 7.00</div>
             <MapPin size={32} className="text-orange-500 fill-white drop-shadow-md" />
          </div>

          <div className="absolute top-[40%] left-[80%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center opacity-70">
             <MapPin size={24} className="text-slate-400 fill-white" />
          </div>
        </div>
      </div>

      {/* Floating Header */}
      <div className="absolute top-4 left-4 right-4 z-10">
        <div className="bg-white rounded-xl shadow-lg p-3 flex items-center gap-3">
            <div className="bg-slate-100 p-2 rounded-lg">
                <MapPin size={20} className="text-slate-600" />
            </div>
            <div className="flex-1">
                <p className="text-[10px] text-slate-400 font-medium">Location</p>
                <p className="text-sm font-bold text-slate-800">Bandar Sunway</p>
            </div>
            <button className="text-emerald-600 font-bold text-xs bg-emerald-50 px-3 py-1.5 rounded-lg">
                Change
            </button>
        </div>
      </div>

      {/* Bottom Sheet Preview (Simulated) */}
      <div className="absolute bottom-20 left-4 right-4 z-10">
        <div className="bg-white p-4 rounded-xl shadow-xl flex gap-4 items-center">
            <img src="https://picsum.photos/200" className="w-16 h-16 rounded-lg object-cover bg-slate-200" alt="Thumbnail" />
            <div className="flex-1">
                <h3 className="font-bold text-slate-800 text-sm">Bread & Butter Bakery</h3>
                <p className="text-xs text-slate-500 mb-1">Surprise Pastry Bag • 4 items left</p>
                <div className="flex items-center gap-2">
                    <span className="text-emerald-700 font-bold">RM 8.50</span>
                    <span className="text-slate-400 text-xs line-through">RM 25.00</span>
                </div>
            </div>
            <button className="bg-slate-900 text-white p-2.5 rounded-full shadow-lg">
                <Navigation size={18} />
            </button>
        </div>
      </div>
    </div>
  );
};

export default Explore;