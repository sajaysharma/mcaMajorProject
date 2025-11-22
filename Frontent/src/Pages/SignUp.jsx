import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { UserPlus, User, Mail, Lock, Home } from 'lucide-react';
import Input from '../Component/UI/Input';

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log('Signup Data:', formData);
    alert("Account created successfully! (Check console)");
  };

  return (
    <div className="min-h-screen bg-neutral flex items-center justify-center px-4 pt-16">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-green-100 rounded-full mb-4">
            <UserPlus className="h-8 w-8 text-accent" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>
          <p className="text-gray-500 mt-2">Start building your career profile today.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          
          {/* Full Name */}
          <div className="relative">
            <Input 
              label="Full Name"
              type="text"
              name="fullName"
              placeholder="Ajay Sharma"
              value={formData.fullName}
              onChange={handleChange}
            />
            <User className="absolute right-3 top-9 h-5 w-5 text-gray-400" />
          </div>

          {/* Email */}
          <div className="relative">
            <Input 
              label="Email Address"
              type="email"
              name="email"
              placeholder="ajaysharma@example.com"
              value={formData.email}
              onChange={handleChange}
            />
            <Mail className="absolute right-3 top-9 h-5 w-5 text-gray-400" />
          </div>

          {/* Password */}
          <div className="relative">
            <Input 
              label="Password"
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
            />
            <Lock className="absolute right-3 top-9 h-5 w-5 text-gray-400" />
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <Input 
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              placeholder="Repeat password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <Lock className="absolute right-3 top-9 h-5 w-5 text-gray-400" />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            
            className="w-full bg-primary text-white bg-blue-600 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300 shadow-md mt-4"
          >
            Sign Up
          </button>
        </form>

        {/* Footer Links */}
        <div className="mt-6 text-center text-gray-600 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-bold hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;