import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <div className="p-20 text-center animate-pulse">Loading Amazon Selection...</div>;

  return (
    <div className="home">
      <div className="container-amazon">
        {/* Banner */}
        <img 
          className="home-banner"
          src="https://images-eu.ssl-images-amazon.com/images/G/31/img24/Sports/April/Gateway/Cricket/Banners/1500x600_Cricket_Banners_1._CB560447333_.jpg" 
          alt="Amazon Banner" 
        />

        {/* Top Cards Row */}
        <div className="home-row">
          <div className="amazon-card">
            <h2>Up to 70% off | Electronics</h2>
            <img src="https://images-eu.ssl-images-amazon.com/images/G/31/img22/Electronics/BAU/Page/Revamp/Creatives/Headphones_1x._CB622634372_.png" alt="Electronics" />
            <Link to="/">See all deals</Link>
          </div>
          <div className="amazon-card">
            <h2>Luxury for your home</h2>
            <img src="https://images-eu.ssl-images-amazon.com/images/G/31/img21/Kitchen/Gateway/April24/BAU/B07RMXG6D3_1x._CB560565818_.jpg" alt="Home" />
            <Link to="/">Shop now</Link>
          </div>
          <div className="amazon-card">
            <h2>Latest Smartwatches</h2>
            <img src="https://images-eu.ssl-images-amazon.com/images/G/31/img22/Wearables/Gateway/Nov/BAU/Watches_1x._CB606480534_.jpg" alt="Watches" />
            <Link to="/">Explore more</Link>
          </div>
          <div className="amazon-card hidden lg:flex">
            <h2>Sign in for the best experience</h2>
            <Link to="/login" className="bg-amazon-orange text-center py-2 rounded-lg font-bold text-gray-900 mt-4 mb-4">Sign in securely</Link>
            <img src="https://images-eu.ssl-images-amazon.com/images/G/31/img16/Men/Beauty/May16/Grooming/SBC_1x._CB485935392_.jpg" alt="Grooming" />
          </div>
        </div>

        {/* Product Selection Section */}
        <div className="px-5 py-5">
          <div className="bg-white p-5 rounded-sm">
            <h2 className="text-xl font-bold mb-4">Inspired by your browsing history</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(0, 4).map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        </div>

        {/* Second Row of Cards */}
        <div className="home-row">
          <div className="amazon-card">
            <h2>Starting ₹99 | Garden</h2>
            <img src="https://images-eu.ssl-images-amazon.com/images/G/31/img18/LawnGarden/Jan21/bau/GW/SBC_1_1x._CB661413155_.jpg" alt="Garden" />
            <Link to="/">See all</Link>
          </div>
          <div className="amazon-card">
            <h2>Automotive Essentials</h2>
            <img src="https://m.media-amazon.com/images/I/41-9YmN6E-L._AC_SY200_.jpg" alt="Automotive" />
            <Link to="/">Shop now</Link>
          </div>
          <div className="flex-1 min-w-[300px] m-[10px] hidden md:block">
            {/* Promotional block or dynamic content */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
