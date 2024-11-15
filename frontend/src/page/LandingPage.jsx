import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 p-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Presto</h1>
      <p className="text-lg text-gray-600 mb-8">Create, edit, and share your presentations with ease.</p>
      
      <div className="flex space-x-4">
        <button 
          onClick={() => navigate('/login')}
          className="px-6 py-2 bg-blue-500 text-white rounded-md shadow-md hover:bg-blue-600 transition duration-300">
          Login
        </button>
        
        <button 
          onClick={() => navigate('/register')}
          className="px-6 py-2 bg-green-500 text-white rounded-md shadow-md hover:bg-green-600 transition duration-300">
          Register
        </button>
      </div>
    </div>
  );
};

export default LandingPage;