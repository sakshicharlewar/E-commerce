import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="flex flex-col bg-white p-4 cursor-pointer hover:shadow-lg transition-shadow border border-gray-100 h-full">
      <Link to={`/product/${product._id}`} className="flex-1">
        <div className="aspect-square mb-3 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-contain"
          />
        </div>
        <h3 className="text-sm font-medium line-clamp-2 mb-1 hover:text-amazon-orange">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-1">
          <div className="flex text-amazon-orange">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
            ))}
          </div>
          <span className="text-xs text-blue-600">{product.numReviews || 0}</span>
        </div>
        <div className="flex items-baseline gap-1 mt-auto">
          <span className="text-xs align-top mt-1">$</span>
          <span className="text-xl font-bold">{Math.floor(product.price)}</span>
          <span className="text-xs font-bold">{((product.price % 1) * 100).toFixed(0).padStart(2, '0')}</span>
        </div>
      </Link>
      
      <div className="mt-3">
        <button 
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
          className="w-full py-1.5 bg-amazon-orange hover:bg-amazon-orange-hover rounded-full text-xs font-bold shadow-sm transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
