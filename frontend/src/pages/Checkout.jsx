import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';

const stripePromise = loadStripe('pk_test_placeholder');

const CheckoutForm = ({ amount }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const { clearCart } = useCart();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setProcessing(true);
    if (!stripe || !elements) return;
    
    setTimeout(() => {
      setSucceeded(true);
      setProcessing(false);
      clearCart();
      setTimeout(() => navigate('/'), 3000);
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 border border-gray-200 rounded-lg shadow-sm">
      <h3 className="text-xl font-bold border-b pb-3">Payment Method</h3>
      
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <input type="radio" checked readOnly />
          <span className="font-bold text-sm text-gray-700">Credit or Debit Card</span>
        </div>
        
        <div className="p-4 border rounded bg-gray-50">
          <CardElement options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#121212',
                '::placeholder': { color: '#aab7c4' },
              },
            },
          }} />
        </div>
      </div>

      <div className="border-t pt-6">
        <div className="bg-[#f0f2f2] p-4 rounded-lg text-xs leading-relaxed text-gray-600 mb-6">
          By placing your order, you agree to Amazon's <span className="text-blue-600">privacy notice</span> and <span className="text-blue-600">conditions of use</span>.
        </div>
        
        <button
          disabled={processing || succeeded}
          className="w-full amazon-btn-orange font-medium text-sm py-2 hover:border-gray-400 disabled:bg-gray-200"
        >
          {processing ? 'Processing...' : succeeded ? 'Order Placed!' : `Place your order`}
        </button>
      </div>

      {succeeded && (
        <div className="text-center text-green-700 font-bold mt-4">
          Order successful! Redirecting to home...
        </div>
      )}
    </form>
  );
};

const Checkout = () => {
  const { cartItems } = useCart();
  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-white">
      {/* Simplified Header */}
      <div className="bg-[#f0f2f2] py-4 border-b">
        <div className="container mx-auto px-4 flex justify-between items-center max-w-5xl">
          <Link to="/" className="text-2xl font-bold">
            amazon<span className="text-amazon-orange">.in</span>
          </Link>
          <h1 className="text-2xl font-normal hidden md:block text-gray-700">Checkout</h1>
          <Lock size={20} className="text-gray-400" />
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="flex flex-col md:flex-row gap-10">
          
          <div className="flex-grow space-y-8">
            <section className="border-b pb-8">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="text-gray-400">1</span> Shipping Address
              </h2>
              <div className="ml-5 text-sm">
                <p className="font-bold">John Doe</p>
                <p>Flat 402, Sunshine Apartments</p>
                <p>Worli, Mumbai 400018</p>
                <p className="text-blue-600 cursor-pointer">Change</p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="text-gray-400">2</span> Review items and shipping
              </h2>
              <div className="ml-5 space-y-4">
                {cartItems.map(item => (
                  <div key={item._id} className="flex gap-4 p-3 border rounded">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-contain" />
                    <div className="text-sm">
                      <p className="font-bold">{item.name}</p>
                      <p className="text-gray-600">Qty: {item.qty}</p>
                      <p className="text-red-700 font-bold">${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="md:w-80 shrink-0">
            <div className="sticky top-10 space-y-4">
              <Elements stripe={stripePromise}>
                <CheckoutForm amount={total} />
              </Elements>

              <div className="bg-white p-6 border rounded-lg shadow-sm">
                <h3 className="font-bold border-b pb-2 mb-4">Order Summary</h3>
                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Items:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery:</span>
                    <span className="text-green-700">FREE</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-bold text-red-700 text-lg">
                    <span>Order Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-center text-xs text-gray-500 justify-center">
                <ShieldCheck size={16} />
                <span>How are shipping costs calculated?</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
