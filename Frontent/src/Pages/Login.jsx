import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogIn, Mail, Lock } from 'lucide-react';
import Input from '../Component/UI/Input'; // Importing our reusable component

const Login = () => {
  // State to store user input
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login Data:', formData);
    // Here you will eventually send data to your backend
    alert("Login form submitted! (Check console)");
  };

  return (
    <div className="min-h-screen bg-neutral flex items-center justify-center px-4 pt-16">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full transform transition-all hover:scale-[1.01]">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-indigo-100 rounded-full mb-4">
            <LogIn className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Please sign in to continue your journey.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          
          {/* Email Field */}
          <div className="relative">
            <Input 
              label="Email Address"
              type="email"
              name="email"
              placeholder="ajaysharma@example.com"
              value={formData.email}
              onChange={handleChange}
            />
            {/* Icon overlay (optional styling tweak) */}
            <Mail className="absolute right-3 top-9 h-5 w-5 text-gray-400" />
          </div>

          {/* Password Field */}
          <div className="relative">
            <Input 
              label="Password"
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
            <Lock className="absolute right-3 top-9 h-5 w-5 text-gray-400" />
          </div>

          {/* Remember me & Forgot Password */}
          <div className="flex items-center justify-between mb-6 text-sm">
            <label className="flex items-center text-gray-600">
              <input type="checkbox" className="mr-2 rounded text-primary focus:ring-primary" />
              Remember me
            </label>
            <a href="#" className="text-primary hover:underline font-medium">Forgot Password?</a>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full bg-primary text-white bg-blue-600 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300 shadow-md"
          >
            Sign In
          </button>
        </form>

        {/* Footer Links */}
        <div className="mt-6 text-center text-gray-600 text-sm">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary font-bold hover:underline">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;