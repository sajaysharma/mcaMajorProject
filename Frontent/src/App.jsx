import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from "./Component/layout/Navbar.jsx"
import Home from './Pages/Home.jsx';
import LogIn from './Pages/Login.jsx';   // Import Login
import SignUp from './Pages/SignUp.jsx'; // Import SignUp
import Footer from "./Component/layout/Footer.jsx"
import HeroSection from './Component/layout/HeroSection.jsx';
import Dashboard from './Pages/Dashboard.jsx';

function App() {
  return (
     <Router>
      <div className="flex flex-col min-h-screen bg-neutral">
        {/* Navbar */}
        <Navbar/>
        {/* <HeroSection/> */}
        {/* Main Content */}
        <main className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LogIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;