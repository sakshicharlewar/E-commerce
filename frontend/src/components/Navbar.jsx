import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, MapPin, ChevronDown, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <header className="sticky top-0 z-50">
      {/* Upper Navigation: Belt */}
      <div className="nav-belt">
        {/* Logo */}
        <Link to="/" className="nav-link-amazon mr-2">
          <span className="text-xl font-bold tracking-tight">amazon<span className="text-amazon-orange">.in</span></span>
        </Link>

        {/* Delivery Location */}
        <div className="nav-link-amazon hidden md:flex flex-row items-center gap-1">
          <MapPin size={18} className="mt-2" />
          <div>
            <span className="nav-line-1 text-gray-400">Delivering to Mumbai 400001</span>
            <span className="nav-line-2">Update location</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="nav-search-bar mx-4 hidden sm:flex">
          <select className="nav-search-dropdown outline-none">
            <option>All Categories</option>
            <option>Electronics</option>
            <option>Lifestyle</option>
            <option>Kitchen</option>
          </select>
          <input 
            type="text" 
            className="nav-search-input text-gray-900" 
            placeholder="Search Amazon.in"
          />
          <div className="nav-search-submit">
            <Search size={22} color="#121212" />
          </div>
        </div>

        {/* Global/Account/Orders/Cart */}
        <div className="flex items-center">
          {/* Account */}
          <Link to={user ? "/profile" : "/login"} className="nav-link-amazon">
            <span className="nav-line-1">Hello, {user ? user.name : 'sign in'}</span>
            <div className="flex items-center">
              <span className="nav-line-2">Account & Lists</span>
              <ChevronDown size={14} className="ml-1 mt-1 text-gray-400" />
            </div>
          </Link>

          {/* Orders */}
          <div className="nav-link-amazon hidden md:flex">
            <span className="nav-line-1">Returns</span>
            <span className="nav-line-2">& Orders</span>
          </div>

          {/* Cart */}
          <Link to="/cart" className="nav-link-amazon flex-row items-end relative">
            <div className="relative">
              <ShoppingCart size={32} />
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 text-amazon-orange font-bold text-base">
                {cartCount}
              </span>
            </div>
            <span className="nav-line-2 pb-1 ml-1 hidden md:block">Cart</span>
          </Link>
        </div>
      </div>

      {/* Lower Navigation: Main Menu */}
      <div className="nav-main">
        <div className="flex items-center gap-1 font-bold cursor-pointer hover:border-white border border-transparent p-1">
          <Menu size={20} />
          <span>All</span>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar whitespace-nowrap">
          <span className="hover:border-white border border-transparent p-1 cursor-pointer">Fresh</span>
          <span className="hover:border-white border border-transparent p-1 cursor-pointer">Amazon miniTV</span>
          <span className="hover:border-white border border-transparent p-1 cursor-pointer">Sell</span>
          <span className="hover:border-white border border-transparent p-1 cursor-pointer">Best Sellers</span>
          <span className="hover:border-white border border-transparent p-1 cursor-pointer">Mobiles</span>
          <span className="hover:border-white border border-transparent p-1 cursor-pointer">Today's Deals</span>
          <span className="hover:border-white border border-transparent p-1 cursor-pointer">Electronics</span>
          <span className="hover:border-white border border-transparent p-1 cursor-pointer">Prime</span>
          <span className="hover:border-white border border-transparent p-1 cursor-pointer">Customer Service</span>
          <span className="hover:border-white border border-transparent p-1 cursor-pointer">Fashion</span>
          <span className="hover:border-white border border-transparent p-1 cursor-pointer">Home & Kitchen</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
