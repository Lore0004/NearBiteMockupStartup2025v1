import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDealById } from '../services/mockData';
import { ArrowLeft, Clock, MapPin, Share2, Info, Star } from 'lucide-react';

const DealDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const deal = getDealById(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!deal) {
    return <div className="p-8 text-center text-slate-500">Deal not found</div>;
  }

  const discountPercentage = Math.round(((deal.originalPrice - deal.discountedPrice) / deal.originalPrice) * 100);

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header Image */}
      <div className="relative h-64 w-full">
        <img 
          src={deal.imageUrl} 
          alt={deal.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black/50 to-transparent p-4 flex justify-between items-start">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative -mt-6 bg-white rounded-t-3xl px-6 pt-8">
        
        {/* Title & Store */}
        <div className="mb-6">
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-2xl font-bold text-slate-900 leading-tight w-3/4">{deal.title}</h1>
            <div className="flex flex-col items-end">
              <span className="text-2xl font-bold text-emerald-600">RM{deal.discountedPrice.toFixed(0)}</span>
              <span className="text-sm text-slate-400 line-through">RM{deal.originalPrice.toFixed(0)}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-slate-200 overflow-hidden">
               <img src={`https://picsum.photos/100?random=${deal.storeId}`} className="w-full h-full object-cover"/>
            </div>
            <span className="text-sm font-semibold text-slate-700">{deal.storeName}</span>
            <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold bg-yellow-50 px-1.5 py-0.5 rounded ml-1">
              <Star size={10} fill="currentColor" /> 4.8
            </div>
          </div>

          <div className="flex gap-3">
             {deal.tags?.map(tag => (
               <span key={tag} className="text-xs font-medium px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg">
                 {tag}
               </span>
             ))}
             <span className="text-xs font-medium px-2.5 py-1 bg-orange-100 text-orange-700 rounded-lg">
                {deal.itemsLeft} left
             </span>
          </div>
        </div>

        <hr className="border-slate-100 mb-6" />

        {/* Pickup Info */}
        <div className="mb-6">
           <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wide">Pickup Details</h3>
           <div className="flex flex-col gap-3">
             <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl">
               <Clock className="text-emerald-600 mt-0.5" size={20} />
               <div>
                 <p className="text-sm font-bold text-slate-800">Today, {deal.pickupTime}</p>
                 <p className="text-xs text-slate-500">Please arrive within this window.</p>
               </div>
             </div>
             <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl">
               <MapPin className="text-emerald-600 mt-0.5" size={20} />
               <div>
                 <p className="text-sm font-bold text-slate-800">Monash University</p>
                 <p className="text-xs text-slate-500">Jalan Lagoon Selatan, Bandar Sunway</p>
                 <p className="text-xs text-emerald-600 font-semibold mt-1">0.4 km away</p>
               </div>
             </div>
           </div>
        </div>

        {/* Description */}
        <div className="mb-8">
           <h3 className="font-bold text-slate-800 mb-2 text-sm uppercase tracking-wide">What you get</h3>
           <p className="text-slate-600 text-sm leading-relaxed">
             {deal.description}
           </p>
           {deal.type === 'Surprise Bag' && (
             <div className="mt-3 flex gap-2 items-start bg-indigo-50 p-3 rounded-lg text-indigo-800 text-xs">
               <Info size={16} className="shrink-0 mt-0.5" />
               <p>This is a Surprise Bag. The contents depend on what is unsold at the end of the day. It's a fun way to save food!</p>
             </div>
           )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4 pb-8 z-50">
        <div className="max-w-lg mx-auto flex items-center gap-4">
           <div className="flex-1">
             <p className="text-xs text-slate-500">Total Price</p>
             <p className="text-xl font-bold text-slate-900">RM {deal.discountedPrice.toFixed(2)}</p>
           </div>
           <button 
             onClick={() => navigate(`/checkout/${deal.id}`)}
             className="flex-1 bg-emerald-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-200 active:scale-95 transition-transform text-center"
           >
             Reserve Now
           </button>
        </div>
      </div>
    </div>
  );
};

export default DealDetail;