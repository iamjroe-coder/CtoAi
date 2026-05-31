import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <div className="w-24 h-24 bg-light-gray rounded-full flex items-center justify-center mx-auto mb-8">
        <ShoppingBag className="h-10 w-10 text-warm-gray" />
      </div>
      <h1 className="text-3xl font-heading mb-4">Your Collection is Empty</h1>
      <p className="text-warm-gray mb-10 leading-relaxed">
        You haven't added any elite equipment to your collection yet. 
        Browse our curated selection to find the perfect tools for your game.
      </p>
      <Link to="/products" className="btn-primary inline-flex items-center">
        Browse Equipment <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
    </div>
  );
};

export default Cart;
