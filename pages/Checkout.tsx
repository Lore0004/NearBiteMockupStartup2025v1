import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDealById } from '../services/mockData';
import { ArrowLeft, CreditCard, ShoppingBag, Store, ChevronRight } from 'lucide-react';

const Checkout: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const deal = getDealById(id);
  const [quantity, setQuantity] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
      window.scrollTo(0, 0);
  }, []);

  if (!deal) return null;

  const total = deal.discountedPrice * quantity;
  const saved = (deal.originalPrice - deal.discountedPrice) * quantity;

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      navigate('/order-success', { state: { deal, quantity, total, saved } });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-safe">
      {/* Header */}
      <div className="bg-white p-4 flex items-center gap-4 sticky top-0 z-10 border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="text-slate-600">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-bold text-lg text-slate-800">Checkout</h1>
      </div>

      <div className="p-4 max-w-lg mx-auto">
        
        {/* Order Summary Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mb-4">
          <h2 className="font-bold text-slate-800 mb-3 text-sm">Order Summary</h2>
          <div className="flex gap-3 mb-4">
            <div className="w-16 h-16 rounded-lg bg-slate-100 overflow-hidden shrink-0">
               <img src={deal.imageUrl} alt={deal.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
               <h3 className="font-bold text-slate-800 text-sm line-clamp-1">{deal.title}</h3>
               <p className="text-xs text-slate-500 mb-1">{deal.storeName}</p>
               <p className="text-xs font-semibold text-emerald-600">RM {deal.discountedPrice.toFixed(2)}</p>
            </div>
          </div>
          
          <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl">
             <span className="text-sm font-medium text-slate-600">Quantity</span>
             <div className="flex items-center gap-4 bg-white px-2 py-1 rounded-lg border border-slate-200">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-6 h-6 flex items-center justify-center text-slate-500 hover:text-slate-800 font-bold"
                >
                  -
                </button>
                <span className="font-bold text-slate-800 w-4 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(deal.itemsLeft, quantity + 1))}
                  className="w-6 h-6 flex items-center justify-center text-slate-500 hover:text-slate-800 font-bold"
                >
                  +
                </button>
             </div>
          </div>
        </div>

        {/* Pickup Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mb-4">
           <div className="flex items-center gap-3">
             <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
               <Store size={20} />
             </div>
             <div className="flex-1">
               <p className="text-xs text-slate-400 font-medium">Pickup at</p>
               <p className="text-sm font-bold text-slate-800">{deal.storeName}</p>
             </div>
           </div>
           <div className="ml-11 mt-2 pt-2 border-t border-slate-50">
             <p className="text-xs text-slate-500">Time: <span className="font-semibold text-slate-700">{deal.pickupTime}</span></p>
           </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mb-6">
           <h2 className="font-bold text-slate-800 mb-3 text-sm">Payment Method</h2>
           <div className="flex items-center justify-between p-3 border border-emerald-500 bg-emerald-50/50 rounded-xl cursor-pointer">
              <div className="flex items-center gap-3">
                 <CreditCard size={20} className="text-emerald-600" />
                 <span className="text-sm font-semibold text-slate-800">Pay at Pickup</span>
              </div>
              <div className="w-4 h-4 rounded-full border-4 border-emerald-500 bg-white"></div>
           </div>
           <div className="flex items-center justify-between p-3 mt-2 rounded-xl opacity-50 cursor-not-allowed">
              <div className="flex items-center gap-3">
                 <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white text-[10px] font-bold">TnG</div>
                 <span className="text-sm font-semibold text-slate-800">Touch 'n Go eWallet</span>
              </div>
              <ChevronRight size={16} className="text-slate-400" />
           </div>
        </div>

        {/* Total Summary */}
        <div className="mb-8 space-y-2">
           <div className="flex justify-between text-sm text-slate-500">
             <span>Subtotal</span>
             <span>RM {(deal.discountedPrice * quantity).toFixed(2)}</span>
           </div>
           <div className="flex justify-between text-sm text-slate-500">
             <span>Platform Fee (Free for Beta)</span>
             <span className="line-through">RM 1.00</span>
           </div>
           <div className="flex justify-between items-center pt-2 border-t border-slate-200 mt-2">
             <span className="font-bold text-slate-800">Total</span>
             <span className="font-bold text-xl text-emerald-600">RM {total.toFixed(2)}</span>
           </div>
           <p className="text-right text-xs text-emerald-600 font-medium">You save RM {saved.toFixed(2)}!</p>
        </div>

        {/* CTA */}
        <button 
          onClick={handlePayment}
          disabled={isProcessing}
          className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-200 active:scale-95 transition-all disabled:opacity-70 disabled:scale-100 flex items-center justify-center gap-2"
        >
          {isProcessing ? 'Processing...' : (
            <>
              <ShoppingBag size={20} />
              Confirm Reservation
            </>
          )}
        </button>
        <p className="text-center text-[10px] text-slate-400 mt-3">
          By confirming, you agree to pick up your order within the specified time.
        </p>

      </div>
    </div>
  );
};

export default Checkout;