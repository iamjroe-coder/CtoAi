import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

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

const ProductCard = ({ product }) => {
  const image = getPlaceholderImage(product.category, product.name);

  return (
    <div className="bg-white rounded-lg shadow-card border border-gray-100 overflow-hidden group hover:shadow-card-hov transition-all duration-300">
      <Link to={`/products/${product.id}`} className="block aspect-square overflow-hidden bg-light-gray">
        <img 
          src={image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </Link>
      <div className="p-5">
        <div className="text-xs font-semibold text-elite-gold uppercase tracking-widest mb-1">{product.brand}</div>
        <Link to={`/products/${product.id}`}>
          <h3 className="font-heading text-lg text-charcoal group-hover:text-fairway-mid transition-colors line-clamp-1">{product.name}</h3>
        </Link>
        <div className="mt-4 flex items-center justify-between">
          <div>
            {product.msrp > product.price && (
              <span className="text-xs text-warm-gray line-through mr-2">${product.msrp.toLocaleString()}</span>
            )}
            <span className="text-lg font-bold text-fairway-dark">${product.price.toLocaleString()}</span>
          </div>
          <button className="p-2.5 rounded-full bg-off-white text-fairway-dark hover:bg-fairway-dark hover:text-white transition-all duration-300 shadow-sm">
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
