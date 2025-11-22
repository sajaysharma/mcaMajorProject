import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react'; // Icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Function to toggle mobile menu
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="ml-2 text-xl font-bold text-gray-800">CareerGuide</span>
            </Link>
          </div>

          {/* Desktop Menu (Hidden on small screens) */}
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-primary transition">Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-primary transition">About</Link>
            <Link to="/login" className="text-gray-600 hover:text-primary transition">Login</Link>
            <Link to="/dashboard" className="text-gray-600 hover:text-primary transition">Deshboard</Link>
            <Link to="/signup" className="bg-primary text-white px-4 bg-blue-500 py-2 rounded-md hover:bg-indigo-700 transition">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-gray-600 focus:outline-none">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown (Visible only when isOpen is true) */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 text-gray-600 hover:bg-neutral rounded-md">Home</Link>
            <Link to="/about" className="block px-3 py-2 text-gray-600 hover:bg-neutral rounded-md">About</Link>
            <Link to="/login" className="block px-3 py-2 text-gray-600 hover:bg-neutral rounded-md">Login</Link>
            <Link to="/signup" className="block px-3 py-2 text-primary font-semibold hover:bg-neutral rounded-md">Get Started</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;