import React from "react";
import { Link } from "react-router-dom";
import { Home, ShoppingCart, Search } from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = ({ searchTerm, setSearchTerm }) => {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur-md text-white shadow-2xl shadow-gray-950/70 border-b border-orange-900">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to={"/"}>
          <div className="flex items-center space-x-3 cursor-pointer">
            <Home className="w-8 h-8 text-orange-400 drop-shadow-lg" />
            <h1 className="text-4xl font-extrabold tracking-widest drop-shadow-lg">
              SaChiN<span className="text-orange-400"> Store</span>
            </h1>
          </div>
        </Link>

        {/* Right Side */}
        <nav className="flex items-center space-x-6">
          
          {/* Search Bar */}
          <div className="mb-2 p-2 bg-gray-900 rounded-2xl shadow-xl border border-y-gray-800">
            <div className="flex items-center border border-gray-700 rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-orange-600/50 transition duration-300 bg-gray-800">
              <Search className="w-10 h-3 text-gray-500 ml-4" />
              <input
                type="text"s
                placeholder="Search high-performance product by name or feature..."
                className="w-full p-4 outline-none text-white bg-gray-800 placeholder-gray-500 text-base font-medium"
                aria-label="Search Products"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Cart */}
          <Link
            to={"/cart"}
            className="relative p-3 bg-orange-500/10 rounded-xl hover:bg-orange-500/20 transition duration-200 border border-orange-400/50 shadow-lg cursor-pointer"
          >
            <ShoppingCart className="w-6 h-6 text-orange-400" />

            {cartCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full min-w-[24px] h-[20px]">
                {cartCount}
              </span>
            )}
          </Link>

        </nav>
      </div>
    </header>
  );
};

export default Navbar;
