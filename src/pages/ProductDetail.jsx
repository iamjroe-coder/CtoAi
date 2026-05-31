import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Star, ShieldCheck, Truck, ArrowLeft, CheckCircle } from 'lucide-react';
import productsData from '../data/products.json';

const getPlaceholderImage = (category, name) => {
  const cat = category.toLowerCase();
  const n = name.toLowerCase();
  if (n.includes('driver')) return '/assets/design/placeholders/product-driver.png';
  if (n.includes('putter')) return '/assets/design/placeholders/product-putter.png';
  if (cat.includes('launch monitor')) return '/assets/design/placeholders/product-launch-monitor.png';
  if (cat.includes('enclosure') || cat.includes('simulator')) return '/assets/design/placeholders/product-simulator.png';
  if (cat.includes('mat') || cat.includes('turf')) return '/assets/design/placeholders/product-turf.png';
  if (cat.includes('screen')) return '/assets/design/placeholders/product-impact-screen.png';
  return '/assets/design/placeholders/product-simulator.png';
};

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const found = productsData.find(p => p.id === id);
    if (found) setProduct(found);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-heading mb-4">Product not found</h2>
        <Link to="/products" className="text-fairway-mid hover:underline flex items-center justify-center">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Equipment
        </Link>
      </div>
    );
  }

  const image = getPlaceholderImage(product.category, product.name);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link to="/products" className="inline-flex items-center text-warm-gray hover:text-fairway-dark mb-10 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Elite Equipment
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-card border border-gray-100 p-8 flex items-center justify-center">
          <img src={image} alt={product.name} className="max-w-full max-h-full object-contain" />
        </div>
        
        <div className="flex flex-col">
          <div className="text-xs font-bold text-elite-gold uppercase tracking-[0.2em] mb-3">{product.brand}</div>
          <h1 className="text-4xl md:text-5xl font-heading text-charcoal mb-6">{product.name}</h1>
          
          <div className="flex items-center space-x-4 mb-8">
            <div className="text-3xl font-bold text-fairway-dark">${product.price.toLocaleString()}</div>
            {product.msrp > product.price && (
              <div className="text-xl text-warm-gray line-through">${product.msrp.toLocaleString()}</div>
            )}
            <div className="bg-light-gray px-3 py-1 rounded-full text-[10px] font-bold text-warm-gray uppercase tracking-widest leading-none">In Stock</div>
          </div>

          <p className="text-charcoal/80 text-lg leading-relaxed mb-10">
            {product.description}
          </p>
          
          <div className="bg-off-white rounded-2xl p-8 mb-10 border border-gray-100">
            <h3 className="font-bold text-charcoal mb-6 flex items-center">
              <CheckCircle className="h-5 w-5 text-fairway-mid mr-2" /> Key Specifications
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex flex-col border-b border-gray-200/50 pb-2">
                  <dt className="text-[10px] font-bold text-warm-gray uppercase tracking-widest mb-1">{key}</dt>
                  <dd className="text-sm text-charcoal font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <button className="flex-grow btn-primary !py-5 text-base !rounded-xl flex items-center justify-center">
              <ShoppingCart className="mr-3 h-6 w-6" /> Add to Collection
            </button>
            <button className="btn-secondary !py-5 !rounded-xl">Concierge Inquiry</button>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 grid grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center">
              <Truck className="h-6 w-6 text-elite-gold mb-2" />
              <span className="text-[10px] font-bold text-warm-gray uppercase tracking-widest">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <ShieldCheck className="h-6 w-6 text-elite-gold mb-2" />
              <span className="text-[10px] font-bold text-warm-gray uppercase tracking-widest">Verified Quality</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <Star className="h-6 w-6 text-elite-gold mb-2" />
              <span className="text-[10px] font-bold text-warm-gray uppercase tracking-widest">Expert Support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
