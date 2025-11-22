import React from 'react';
import { Briefcase, DollarSign, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CareerCard = ({ title, match, salary, description, id }) => {
  // Function to determine color based on match percentage
  const getMatchColor = (percentage) => {
    if (percentage >= 90) return 'text-green-600 bg-green-100';
    if (percentage >= 70) return 'text-blue-600 bg-blue-100';
    return 'text-yellow-600 bg-yellow-100';
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-6 border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-indigo-50 rounded-lg">
          <Briefcase className="h-6 w-6 text-primary" />
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-bold ${getMatchColor(match)}`}>
          {match}% Match
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-500 text-sm mb-4 line-clamp-2">{description}</p>

      <div className="flex items-center text-gray-600 text-sm mb-6">
        <DollarSign className="h-4 w-4 mr-1" />
        <span>{salary}</span>
      </div>

      <Link 
        to={`/career/${id}`} 
        className="block w-full text-center bg-neutral hover:bg-indigo-50 text-primary font-semibold py-2 rounded-lg transition border border-indigo-100"
      >
        View Details
      </Link>
    </div>
  );
};

export default CareerCard;