import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import BundleListing from './pages/BundleListing';
import Cart from './pages/Cart';

// Placeholder components for other pages
const Placeholder = ({ title }) => (
  <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
    <h1 className="text-4xl font-heading mb-4">{title}</h1>
    <p className="text-warm-gray max-w-md">This premium experience is being curated. Check back soon for our exclusive {title.toLowerCase()}.</p>
  </div>
);

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/bundles" element={<BundleListing />} />
          <Route path="/about" element={<Placeholder title="Our Curation" />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
