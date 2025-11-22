import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <>
       <div className="w-full bg-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* ------ LEFT CONTENT ------ */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#1e293b] leading-tight">
            Find the <span className="text-[#2563eb]">Right Career</span><br />
            Built Just for You
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Get personalized career suggestions, skill recommendations,
            and a complete roadmap based on your strengths and interests.
          </p>

          {/* CTA Button */}
          <div className="mt-8">
            <Link
              to="/quiz"
              className="px-8 py-3 bg-[#2563eb] text-white rounded-lg shadow-lg text-lg font-medium hover:bg-[#1e40af] transition"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* ------ RIGHT IMAGE / ILLUSTRATION ------ */}
        <div className="flex justify-center">
          <div className="w-full max-w-md bg-white  rounded-2xl p-6 border border-gray-400">
            <img
              src="https://cdn-icons-png.flaticon.com/512/9120/9120272.png"
              alt="Career Guidance Illustration"
              className="w-full object-contain drop-shadow-md"
            />
          </div>
        </div>

      </div>
    </div>
    </>
  );
};

export default HeroSection;
