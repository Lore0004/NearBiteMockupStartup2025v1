import React from 'react';
import { Home, Map, Heart, User, Store } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  const isActive = (p: string) => {
    return path === p ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600';
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-3 px-6 z-50 pb-safe">
      <div className="flex justify-between items-center max-w-lg mx-auto">
        <Link to="/" className={`flex flex-col items-center gap-1 transition-colors ${isActive('/')}`}>
          <Home size={24} strokeWidth={path === '/' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        
        <Link to="/explore" className={`flex flex-col items-center gap-1 transition-colors ${isActive('/explore')}`}>
          <Map size={24} strokeWidth={path === '/explore' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Map</span>
        </Link>
        
        <Link to="/donate" className={`flex flex-col items-center gap-1 transition-colors ${isActive('/donate')}`}>
          <Heart size={24} strokeWidth={path === '/donate' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Donate</span>
        </Link>

        <Link to="/merchant" className={`flex flex-col items-center gap-1 transition-colors ${isActive('/merchant')}`}>
          <Store size={24} strokeWidth={path === '/merchant' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Shop</span>
        </Link>

        <Link to="/profile" className={`flex flex-col items-center gap-1 transition-colors ${isActive('/profile')}`}>
          <User size={24} strokeWidth={path === '/profile' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Profile</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navigation;