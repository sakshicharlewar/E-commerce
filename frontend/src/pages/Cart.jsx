import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ChevronDown, CheckCircle2 } from 'lucide-react';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const itemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  if (cartItems.length === 0) {
    return (
      <div className="cart-container flex flex-col items-center justify-center">
        <div className="bg-white p-10 rounded-sm shadow-sm text-center max-w-2xl">
          <h1 className="text-3xl font-bold mb-4">Your Amazon Cart is empty</h1>
          <p className="mb-6">Your Shopping Cart lives to serve. Give it purpose — fill it with groceries, clothing, household supplies, electronics, and more.</p>
          <Link to="/" className="text-blue-600 hover:underline">Continue shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="container mx-auto flex flex-col lg:flex-row gap-6">
        
        {/* Cart Left Section */}
        <div className="cart-left shadow-sm">
          <h1 className="text-3xl font-medium border-bottom pb-4 mb-0">Shopping Cart</h1>
          <div className="text-right text-sm text-gray-500 mb-0 border-bottom pb-1">Price</div>

          {cartItems.map((item) => (
            <div key={item._id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-image" />
              <div className="cart-item-info flex-grow">
                <h2>{item.name}</h2>
                <p className="text-green-700 text-xs mb-1">In stock</p>
                <p className="text-xs text-gray-500 mb-2">Eligible for FREE Shipping</p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center bg-gray-100 border border-gray-300 rounded-lg px-2 h-7 text-xs shadow-sm">
                    <span>Qty: {item.qty}</span>
                    <ChevronDown size={14} className="ml-1" />
                  </div>
                  <div className="cart-item-actions">
                    <span onClick={() => removeFromCart(item._id)}>Delete</span>
                    <span className="border-l border-gray-300 h-3"></span>
                    <span>Save for later</span>
                    <span className="border-l border-gray-300 h-3"></span>
                    <span>See more like this</span>
                  </div>
                </div>
              </div>
              <div className="cart-item-price">
                ${item.price.toFixed(2)}
              </div>
            </div>
          ))}

          <div className="text-right py-4 text-xl">
            Subtotal ({itemCount} item{itemCount !== 1 ? 's' : ''}): <span className="font-bold">${subtotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Cart Right Section */}
        <div className="cart-right shadow-sm space-y-4">
          <div className="flex items-start gap-2 text-green-700 text-xs">
            <CheckCircle2 size={20} className="shrink-0" />
            <div>
              <p>Your order is eligible for FREE Delivery.</p>
              <p className="text-gray-500">Select this option at checkout.</p>
            </div>
          </div>

          <div className="text-xl">
            Subtotal ({itemCount} item{itemCount !== 1 ? 's' : ''}): <span className="font-bold">${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <input type="checkbox" id="gift" />
            <label htmlFor="gift">This order contains a gift</label>
          </div>

          <button 
            onClick={() => navigate('/login?redirect=checkout')}
            className="w-full amazon-btn-yellow font-medium text-sm border hover:border-gray-400 py-1.5"
          >
            Proceed to Buy
          </button>

          <div className="border border-gray-200 rounded p-3 mt-4">
            <div className="flex justify-between items-center cursor-pointer">
              <span className="text-sm font-medium">EMI available</span>
              <ChevronDown size={16} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;
