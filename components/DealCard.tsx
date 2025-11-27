import React from 'react';
import { Clock, MapPin, ShoppingBag } from 'lucide-react';
import { Deal, DealType } from '../types';

interface DealCardProps {
  deal: Deal;
  onPress: () => void;
}

const DealCard: React.FC<DealCardProps> = ({ deal, onPress }) => {
  const discountPercentage = Math.round(((deal.originalPrice - deal.discountedPrice) / deal.originalPrice) * 100);
  const isSurprise = deal.type === DealType.SURPRISE_BAG;

  return (
    <div 
      onClick={onPress}
      className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden active:scale-[0.98] transition-transform duration-200 cursor-pointer flex flex-col h-full"
    >
      {/* Image Header */}
      <div className="relative h-32 w-full bg-slate-200">
        <img 
          src={deal.imageUrl} 
          alt={deal.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 left-2 bg-emerald-600 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
          -{discountPercentage}%
        </div>
        {deal.itemsLeft < 5 && (
          <div className="absolute bottom-2 right-2 bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-1 rounded-full shadow-sm border border-orange-200">
            Only {deal.itemsLeft} left!
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-slate-800 text-sm line-clamp-1">{deal.storeName}</h3>
          <span className="text-xs text-slate-500 flex items-center gap-1 whitespace-nowrap">
            <MapPin size={12} /> 0.8km
          </span>
        </div>
        
        <h4 className="text-slate-600 text-xs mb-2 line-clamp-1">{deal.title}</h4>

        <div className="flex items-center gap-2 text-[10px] text-slate-500 mb-3 bg-slate-50 p-1.5 rounded-lg w-fit">
          <Clock size={12} />
          <span>Pickup: {deal.pickupTime}</span>
        </div>

        <div className="mt-auto flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 line-through">RM {deal.originalPrice.toFixed(2)}</span>
            <span className="text-emerald-700 font-bold text-lg">RM {deal.discountedPrice.toFixed(2)}</span>
          </div>
          <button className={`p-2 rounded-full ${isSurprise ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'}`}>
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DealCard;