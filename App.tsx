import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Donate from './pages/Donate';
import MerchantDashboard from './pages/MerchantDashboard';
import Profile from './pages/Profile';
import DealDetail from './pages/DealDetail';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-emerald-200">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/merchant" element={<MerchantDashboard />} />
          <Route path="/profile" element={<Profile />} />
          
          {/* Transaction Flows */}
          <Route path="/deal/:id" element={<DealDetail />} />
          <Route path="/checkout/:id" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Routes>
        <Navigation />
      </div>
    </HashRouter>
  );
};

export default App;