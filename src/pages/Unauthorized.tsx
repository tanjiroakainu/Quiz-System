import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="frosted rounded-xl p-8 text-center border border-white/20 shadow-frost max-w-md">
        <h1 className="text-6xl font-bold text-white mb-4">403</h1>
        <h2 className="text-2xl font-semibold text-white/90 mt-4">Unauthorized Access</h2>
        <p className="text-white/70 mt-2 mb-6">You don't have permission to access this page.</p>
        <Link
          to="/login"
          className="inline-block bg-gradient-to-r from-frost-500 to-frost-600 hover:from-frost-600 hover:to-frost-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200 hover:scale-105"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
