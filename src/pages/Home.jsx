import React from 'react';
import { ArrowRight, Star, ShieldCheck, Truck, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import productsData from '../data/products.json';
import ProductCard from '../components/common/ProductCard';

const Home = () => {
  const featuredProducts = productsData.slice(0, 4);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/design/heroes/hero-banner.png" 
            alt="Golf Course" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-fairway-dark/80 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-12 h-[1px] bg-elite-gold"></div>
              <span className="text-elite-gold font-bold uppercase tracking-[0.3em] text-xs">Premium Golf Curation</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-heading text-white mb-8 leading-tight">
              Elevate Your Game, <br/> 
              <span className="text-white/80">Anywhere.</span>
            </h1>
            <p className="text-xl text-white/70 mb-10 font-body leading-relaxed max-w-lg">
              Elite equipment and professional-grade home simulator setups. 
              Designed for the dedicated golfer who never stops improving.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link to="/products" className="btn-gold !text-charcoal !py-5 !px-10 text-base flex items-center justify-center">
                Shop Equipment <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
              <Link to="/bundles" className="btn-secondary !text-white !border-white hover:!bg-white hover:!text-fairway-dark !py-5 !px-10 text-base flex items-center justify-center">
                Explore Bundles
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-heading text-charcoal mb-4">Curated Selections</h2>
              <p className="text-warm-gray max-w-md">Our expert-chosen picks for this season's most essential gear.</p>
            </div>
            <Link to="/products" className="mt-4 md:mt-0 text-fairway-mid font-bold flex items-center hover:text-elite-gold transition-colors">
              View All Equipment <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Simulator CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/design/heroes/simulator-hero.png" 
            alt="Simulator" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center text-white">
          <Trophy className="h-16 w-16 text-elite-gold mx-auto mb-8" />
          <h2 className="text-4xl md:text-5xl font-heading mb-6">The Pro Shop Experience, At Home.</h2>
          <p className="text-xl mb-10 text-white/80 leading-relaxed">
            Stop waiting for tee times. Our all-in-one simulator bundles provide everything you need to practice, play, and compete from the comfort of your own home.
          </p>
          <Link to="/bundles" className="btn-primary !bg-white !text-fairway-dark hover:!bg-elite-gold hover:!text-white !py-5 !px-12 text-base">
            View Simulator Packages
          </Link>
        </div>
      </section>

      {/* Trust Markers */}
      <section className="py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-light-gray rounded-full flex items-center justify-center mb-6">
                <Truck className="h-8 w-8 text-fairway-dark" />
              </div>
              <h3 className="text-xl font-bold text-charcoal mb-3">Complimentary Shipping</h3>
              <p className="text-warm-gray">Premium delivery service included on all high-ticket simulator equipment.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-light-gray rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="h-8 w-8 text-fairway-dark" />
              </div>
              <h3 className="text-xl font-bold text-charcoal mb-3">Verified Authenticity</h3>
              <p className="text-warm-gray">Every product is sourced directly from authorized manufacturers and suppliers.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-light-gray rounded-full flex items-center justify-center mb-6">
                <Star className="h-8 w-8 text-fairway-dark" />
              </div>
              <h3 className="text-xl font-bold text-charcoal mb-3">Concierge Support</h3>
              <p className="text-warm-gray">Speak with our golf experts for personalized recommendations and setup help.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
