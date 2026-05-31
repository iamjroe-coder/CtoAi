import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-fairway-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-2xl font-heading font-bold text-white mb-6 block">
              Fairway <span className="text-elite-gold">Elite</span>
            </Link>
            <p className="text-white/60 max-w-sm font-body leading-relaxed">
              The premier destination for the dedicated golfer. Curating only the finest professional-grade equipment and at-home simulator environments.
            </p>
          </div>
          <div>
            <h4 className="text-elite-gold font-bold uppercase tracking-widest text-xs mb-6">Collections</h4>
            <ul className="space-y-4 text-sm font-body">
              <li><Link to="/products" className="text-white/60 hover:text-white transition">All Equipment</Link></li>
              <li><Link to="/bundles" className="text-white/60 hover:text-white transition">Simulator Bundles</Link></li>
              <li><Link to="/products?category=Launch Monitors" className="text-white/60 hover:text-white transition">Launch Monitors</Link></li>
              <li><Link to="/products?category=Clubs" className="text-white/60 hover:text-white transition">Elite Clubs</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-elite-gold font-bold uppercase tracking-widest text-xs mb-6">Experience</h4>
            <ul className="space-y-4 text-sm font-body">
              <li><Link to="/about" className="text-white/60 hover:text-white transition">Our Curation</Link></li>
              <li><Link to="/concierge" className="text-white/60 hover:text-white transition">Concierge Support</Link></li>
              <li><Link to="/shipping" className="text-white/60 hover:text-white transition">Shipping Policy</Link></li>
              <li><Link to="/terms" className="text-white/60 hover:text-white transition">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 uppercase tracking-widest font-bold">
          <p>&copy; {new Date().getFullYear()} Fairway Elite Curation. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-8">
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="#" className="hover:text-white transition">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
