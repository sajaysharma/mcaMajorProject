import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart2, BookOpen, Award, ArrowRight } from 'lucide-react';
import CareerCard from '../Component/UI/CareerCard.jsx';

const Dashboard = () => {
  // --- MOCK DATA (This acts as your backend for now) ---
  const userStats = {
    assessments: 2,
    skills: 15,
    topMatch: "Frontend Developer"
  };

  const recommendedCareers = [
    {
      id: 1,
      title: "Frontend Developer",
      match: 95,
      salary: "$70k - $120k",
      description: "Build beautiful user interfaces using React and Tailwind CSS."
    },
    {
      id: 2,
      title: "UX/UI Designer",
      match: 88,
      salary: "$65k - $110k",
      description: "Design user pathways and visual elements for digital products."
    },
    {
      id: 3,
      title: "Product Manager",
      match: 75,
      salary: "$90k - $150k",
      description: "Coordinate teams to build products that customers love."
    }
  ];

  return (
    <div className="min-h-screen bg-neutral pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* 1. Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, User! Here is your career progress.</p>
        </div>

        {/* 2. Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Stat Card 1 */}
          <div className="bg-white p-6 rounded-xl shadow-sm flex items-center border border-gray-100">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-full mr-4">
              <BarChart2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Assessments Taken</p>
              <p className="text-2xl font-bold text-gray-800">{userStats.assessments}</p>
            </div>
          </div>

          {/* Stat Card 2 */}
          <div className="bg-white p-6 rounded-xl shadow-sm flex items-center border border-gray-100">
            <div className="p-3 bg-green-100 text-green-600 rounded-full mr-4">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Skills Identified</p>
              <p className="text-2xl font-bold text-gray-800">{userStats.skills}</p>
            </div>
          </div>

          {/* Stat Card 3 */}
          <div className="bg-white p-6 rounded-xl shadow-sm flex items-center border border-gray-100">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-full mr-4">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Top Career Match</p>
              <p className="text-lg font-bold text-gray-800">{userStats.topMatch}</p>
            </div>
          </div>
        </div>

        {/* 3. Action Banner (The "Quiz" Prompt) */}
        <div className="bg-gradient-to from-primary to-indigo-700 rounded-2xl p-8 text-white mb-10 flex flex-col md:flex-row items-center justify-between shadow-lg">
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl font-bold mb-2">Unsure about your path?</h2>
            <p className="text-indigo-400">Take our AI-powered assessment to get personalized recommendations.</p>
          </div>
          <Link to="/quiz" className="bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition flex items-center">
            Start New Assessment <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>

        {/* 4. Recommended Careers Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recommended for You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedCareers.map((career) => (
              <CareerCard 
                key={career.id}
                id={career.id}
                title={career.title} 
                match={career.match}
                salary={career.salary}
                description={career.description}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;