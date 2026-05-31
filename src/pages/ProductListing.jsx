import React, { useState, useEffect } from 'react';
import ProductCard from '../components/common/ProductCard';
import productsData from '../data/products.json';

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All Categories');
  const [sort, setSort] = useState('Featured');

  useEffect(() => {
    let filtered = [...productsData];
    if (category !== 'All Categories') {
      filtered = filtered.filter(p => p.category === category);
    }
    
    if (sort === 'Price: Low to High') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'Price: High to Low') {
      filtered.sort((a, b) => b.price - a.price);
    }
    
    setProducts(filtered);
  }, [category, sort]);

  const categories = ['All Categories', ...new Set(productsData.map(p => p.category))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-gray-100 pb-8">
        <div>
          <h1 className="text-4xl font-heading text-charcoal mb-4">Elite Equipment</h1>
          <p className="text-warm-gray max-w-lg">
            Professional-grade tools curated for golfers who demand precision and performance.
          </p>
        </div>
        <div className="flex space-x-4 mt-8 md:mt-0">
          <div className="flex flex-col">
            <label className="text-[10px] font-bold text-warm-gray uppercase tracking-widest mb-1 ml-1">Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border-gray-200 rounded-md shadow-sm focus:border-fairway-mid focus:ring-fairway-mid text-sm py-2.5 pl-3 pr-10"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div className="flex flex-col">
            <label className="text-[10px] font-bold text-warm-gray uppercase tracking-widest mb-1 ml-1">Sort By</label>
            <select 
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border-gray-200 rounded-md shadow-sm focus:border-fairway-mid focus:ring-fairway-mid text-sm py-2.5 pl-3 pr-10"
            >
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl shadow-card border border-gray-50">
          <h3 className="text-xl font-heading text-charcoal mb-2">No products found</h3>
          <p className="text-warm-gray">Try adjusting your filters or check back later.</p>
        </div>
      )}
    </div>
  );
};

export default ProductListing;
