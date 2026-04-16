import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-8 px-4">
      {/* Logo */}
      <Link to="/" className="text-3xl font-bold mb-6">
        amazon<span className="text-amazon-orange">.in</span>
      </Link>

      {/* Login Box */}
      <div className="w-full max-w-[350px] border border-gray-300 rounded-lg p-6 mb-4">
        <h1 className="text-3xl font-normal mb-4">Sign-In</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-bold">Email or mobile phone number</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-400 rounded-sm px-2 py-1.5 text-sm outline-none focus:border-amazon-orange focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] transition-all"
              required
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between">
              <label className="text-sm font-bold">Password</label>
              <Link to="/" className="text-xs text-blue-600 hover:underline hover:text-orange-700">Forgot your password?</Link>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-400 rounded-sm px-2 py-1.5 text-sm outline-none focus:border-amazon-orange focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] transition-all"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full amazon-btn-yellow text-sm py-1 font-normal border border-gray-400 shadow-sm"
          >
            Continue
          </button>
        </form>

        <p className="text-xs mt-6 leading-relaxed">
          By continuing, you agree to Amazon's <span className="text-blue-600 hover:underline">Conditions of Use</span> and <span className="text-blue-600 hover:underline">Privacy Notice</span>.
        </p>

        <div className="mt-6 text-xs flex items-center gap-1 group cursor-pointer text-blue-600">
          <span className="group-hover:text-orange-700">▸ Need help?</span>
        </div>
      </div>

      {/* Register Redirect */}
      <div className="w-full max-w-[350px] flex items-center gap-2 my-4">
        <div className="border-t flex-grow border-gray-200"></div>
        <span className="text-xs text-gray-500 whitespace-nowrap">New to Amazon?</span>
        <div className="border-t flex-grow border-gray-200"></div>
      </div>

      <Link 
        to="/register" 
        className="w-full max-w-[350px] bg-gray-50 border border-gray-300 rounded shadow-sm text-center py-1 text-sm font-normal hover:bg-gray-100 mb-8"
      >
        Create your Amazon account
      </Link>

      {/* Footer */}
      <footer className="w-full border-t border-gray-200 pt-6 flex flex-col items-center gap-4 bg-gradient-to-b from-gray-50 to-white pb-20">
        <div className="flex gap-6 text-xs text-blue-600">
          <span className="hover:underline cursor-pointer">Conditions of Use</span>
          <span className="hover:underline cursor-pointer">Privacy Notice</span>
          <span className="hover:underline cursor-pointer">Help</span>
        </div>
        <p className="text-[10px] text-gray-500">© 1996-2024, Amazon.com, Inc. or its affiliates</p>
      </footer>
    </div>
  );
};

export default Login;
