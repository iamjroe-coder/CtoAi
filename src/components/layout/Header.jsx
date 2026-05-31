import React from 'react';
import { ShoppingCart, Search, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <img src="/assets/design/svg/logo.svg" alt="Fairway Elite" className="h-10 w-auto" onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}/>
              <span className="text-2xl font-heading font-bold text-fairway-dark hidden" style={{display: 'none'}}>
                Fairway <span className="text-elite-gold">Elite</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10">
            <Link to="/products" className="text-[13px] font-bold text-fairway-dark hover:text-elite-gold uppercase tracking-widest transition-colors">
              Equipment
            </Link>
            <Link to="/bundles" className="text-[13px] font-bold text-fairway-dark hover:text-elite-gold uppercase tracking-widest transition-colors">
              Bundles
            </Link>
            <Link to="/about" className="text-[13px] font-bold text-fairway-dark hover:text-elite-gold uppercase tracking-widest transition-colors">
              Our Curation
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-fairway-dark hover:text-elite-gold transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <Link to="/cart" className="text-fairway-dark hover:text-elite-gold transition-colors relative group">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-2 -right-2 bg-elite-gold text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border-2 border-white">
                0
              </span>
            </Link>
            <button className="md:hidden text-fairway-dark hover:text-elite-gold transition-colors">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
