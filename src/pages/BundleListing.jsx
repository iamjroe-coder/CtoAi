import React from 'react';
import { CheckCircle, Info, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import bundlesData from '../data/bundles.json';

const BundleListing = () => {
  return (
    <div className="bg-off-white min-h-screen">
      <div className="relative bg-fairway-dark text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src="/assets/design/heroes/simulator-hero.png" alt="Simulator" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-heading mb-6 text-white">Simulator Bundles</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto font-body">
            Curated, all-in-one solutions to bring the professional pro-shop experience into your home. 
            Everything you need for the ultimate practice environment.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 gap-16">
          {bundlesData.map((bundle, index) => (
            <div key={bundle.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} bg-white rounded-[2rem] shadow-card overflow-hidden border border-gray-50`}>
              <div className="lg:w-1/2 aspect-[4/3] lg:aspect-auto relative overflow-hidden bg-light-gray p-12 flex items-center justify-center">
                <img 
                  src="/assets/design/placeholders/product-simulator.png" 
                  alt={bundle.name} 
                  className="w-full h-full object-contain hover:scale-105 transition duration-700"
                />
                <div className="absolute top-8 left-8 bg-elite-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Featured Bundle
                </div>
              </div>
              
              <div className="lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-heading text-charcoal mb-4">{bundle.name}</h2>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="text-3xl font-bold text-fairway-dark">${bundle.total_price.toLocaleString()}</div>
                  <div className="text-lg text-warm-gray line-through">${bundle.msrp.toLocaleString()}</div>
                  <div className="bg-fairway-mid/10 text-fairway-mid px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Save ${(bundle.msrp - bundle.total_price).toLocaleString()}</div>
                </div>
                
                <p className="text-charcoal/70 text-lg mb-8 leading-relaxed">
                  {bundle.description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {bundle.features.map((feature, i) => (
                    <div key={i} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-elite-gold mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-charcoal/80 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="btn-primary !py-4 flex-grow flex items-center justify-center">
                    Explore Configuration <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                  <button className="btn-secondary !py-4 px-8 flex items-center justify-center">
                    <Info className="mr-2 h-4 w-4" /> Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 bg-fairway-dark rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Star className="w-64 h-64 text-white" />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <ShieldCheck className="h-12 w-12 text-elite-gold mx-auto mb-8" />
            <h2 className="text-4xl font-heading mb-6">Need a Custom Setup?</h2>
            <p className="text-xl text-white/70 mb-10 font-body">
              Our expert consultants are ready to help you design a bespoke simulator environment tailored specifically to your space and requirements.
            </p>
            <button className="btn-gold !text-charcoal !bg-white hover:!bg-elite-gold hover:!text-white !px-12 !py-5 text-base">
              Speak with a Specialist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BundleListing;
