import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Brain, Target } from 'lucide-react';
import HeroSection from '../Component/layout/HeroSection';

const Home = () => {
  return (
    <div className="pt-20"> {/* Padding top to account for fixed navbar */}
       <HeroSection/>
      {/* --- HERO SECTION --- */}
      <section className="bg-gradient-to-red from-indigo-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
          
          {/* Left Side: Text */}
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Discover Your Perfect <span className="text-primary">Career Path</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              AI-powered guidance to help you find the right career based on your skills, interests, and personality.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
              <Link to="/signup" className="flex items-center justify-center bg-primary bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition shadow-lg">
                Start Assessment <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/about" className="flex items-center justify-center bg-white text-gray-700 border border-gray-300 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-50 transition">
                Learn More
              </Link>
            </div>
          </div>

          {/* Right Side: Image/Illustration Placeholder */}
          <div className="md:w-1/2 flex justify-center">
            <div className="bg-white p-6 rounded-2xl shadow-2xl max-w-sm w-full">
              {/* Mockup of a result card */}
              <div className="space-y-4">
                <div className="h-40 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Brain className="h-16 w-16 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Analysis Complete</h3>
                <p className="text-gray-500">Top Match: Software Engineer</p>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-accent h-2.5 rounded-full" style={{ width: '92%' }}></div>
                </div>
                <p className="text-xs text-right text-accent font-bold">92% Match</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="mt-4 text-gray-600">Three simple steps to unlock your future.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Feature 1 */}
            <div className="p-6 bg-neutral rounded-xl hover:shadow-md transition">
              <div className="w-12 h-12 bg-indigo-100 text-primary rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">1. Take the Quiz</h3>
              <p className="text-gray-600">Answer questions about your interests, skills, and values.</p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 bg-neutral rounded-xl hover:shadow-md transition">
              <div className="w-12 h-12 bg-indigo-100 text-primary rounded-full flex items-center justify-center mb-4">
                <Brain className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">2. Get AI Analysis</h3>
              <p className="text-gray-600">Our smart algorithm maps your profile to the best career options.</p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 bg-neutral rounded-xl hover:shadow-md transition">
              <div className="w-12 h-12 bg-indigo-100 text-primary rounded-full flex items-center justify-center mb-4">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">3. Skill Roadmap</h3>
              <p className="text-gray-600">Get a personalized learning path to achieve your career goals.</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;