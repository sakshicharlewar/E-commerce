import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      alert('Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-8 px-4">
      {/* Logo */}
      <Link to="/" className="text-3xl font-bold mb-6">
        amazon<span className="text-amazon-orange">.in</span>
      </Link>

      {/* Register Box */}
      <div className="w-full max-w-[350px] border border-gray-300 rounded-lg p-6 mb-8">
        <h1 className="text-3xl font-normal mb-4">Create Account</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-bold">Your name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-400 rounded-sm px-2 py-1.5 text-sm outline-none focus:border-amazon-orange focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] transition-all"
              placeholder="First and last name"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold">Mobile number or email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-400 rounded-sm px-2 py-1.5 text-sm outline-none focus:border-amazon-orange focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] transition-all"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-400 rounded-sm px-2 py-1.5 text-sm outline-none focus:border-amazon-orange focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] transition-all"
              placeholder="At least 6 characters"
              required
            />
            <p className="text-[11px] text-gray-600 italic flex items-center gap-1">
              <span>ⓘ</span> Passwords must be at least 6 characters.
            </p>
          </div>

          <button
            type="submit"
            className="w-full amazon-btn-yellow text-sm py-1 font-normal border border-gray-400 shadow-sm mt-4"
          >
            Continue
          </button>
        </form>

        <p className="text-xs mt-6 leading-relaxed">
          By creating an account, you agree to Amazon's <span className="text-blue-600 hover:underline">Conditions of Use</span> and <span className="text-blue-600 hover:underline">Privacy Notice</span>.
        </p>

        <hr className="my-6 border-gray-200" />

        <div className="text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:underline hover:text-orange-700">Sign-In ▸</Link>
        </div>
      </div>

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

export default Register;
