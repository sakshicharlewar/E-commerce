import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Star, MapPin, ShieldCheck, ChevronDown, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="p-20 text-center animate-pulse">Loading detailed view...</div>;
  if (!product) return <div className="p-20 text-center">Product not found.</div>;

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-10">
          
          {/* Column 1: Image */}
          <div className="md:w-1/3 flex-shrink-0">
            <div className="sticky top-40 bg-white border border-gray-100 p-4">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-auto object-contain max-h-[500px]"
              />
            </div>
          </div>

          {/* Column 2: Info */}
          <div className="md:w-1/3">
            <h1 className="text-2xl font-semibold mb-2">{product.name}</h1>
            <Link to="/" className="text-blue-600 text-sm hover:underline hover:text-orange-700 block mb-2">Visit the Aether Store</Link>
            
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-amazon-orange">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-blue-600 text-sm hover:text-orange-700 cursor-pointer">{product.numReviews} ratings</span>
            </div>

            <hr className="my-4" />

            <div className="flex items-baseline mb-4">
              <span className="text-red-700 text-2xl font-light">-15%</span>
              <div className="ml-2">
                <span className="price-symbol">$</span>
                <span className="price-whole">{Math.floor(product.price)}</span>
                <span className="text-sm font-bold mt-1">{( (product.price % 1) * 100).toFixed(0).padStart(2, '0')}</span>
              </div>
            </div>

            <div className="text-sm text-gray-600 mb-6">
              M.R.P.: <span className="line-through">${(product.price * 1.15).toFixed(2)}</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <img src="https://m.media-amazon.com/images/G/31/marketing/fba/fba-badge_18px-2x._CB485942108_.png" className="h-4" alt="Prime" />
                <span className="text-sm">Fulfilled by Aether</span>
              </div>
              <p className="text-sm">Inclusive of all taxes</p>
              <div className="bg-green-100 text-green-800 text-xs inline-block px-2 py-1 rounded">Great Indian Festival Deals</div>
            </div>

            <hr className="my-6" />

            <h3 className="font-bold mb-3">About this item</h3>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-800">
              {product.description.split('. ').map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>

          {/* Column 3: Buy Box */}
          <div className="md:w-1/4">
            <div className="buy-box space-y-4">
              <div className="flex items-baseline">
                <span className="price-symbol">$</span>
                <span className="price-whole">{Math.floor(product.price)}</span>
                <span className="text-sm font-bold mt-1">{( (product.price % 1) * 100).toFixed(0).padStart(2, '0')}</span>
              </div>

              <div className="text-sm text-blue-600 flex items-center gap-1 hover:text-orange-700 cursor-pointer">
                FREE delivery <span className="font-bold text-gray-900">Tomorrow, April 17</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin size={16} />
                <span>Deliver to Mumbai 400001</span>
              </div>

              <div className="text-green-700 font-bold text-lg">In stock</div>

              <div className="text-sm space-y-1">
                <p>Ships from <span className="text-blue-600">Amazon</span></p>
                <p>Sold by <span className="text-blue-600">Aether Retail</span></p>
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full amazon-btn-yellow font-medium text-sm border hover:border-gray-400"
                >
                  Add to Cart
                </button>
                <button className="w-full amazon-btn-orange font-medium text-sm border hover:border-gray-400">
                  Buy Now
                </button>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600 pt-3">
                <ShieldCheck size={16} />
                <span>Secure transaction</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
