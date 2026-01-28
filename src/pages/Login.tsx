import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FloatingParticles from '../components/shared/FloatingParticles';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (login(email, password)) {
      // Navigate based on user role
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      if (currentUser.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (currentUser.role === 'teacher') {
        navigate('/teacher/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-6 sm:py-8 lg:py-12 px-4 sm:px-6 lg:px-8 relative">
      <FloatingParticles />
      <div className="max-w-md w-full relative z-10">
        <div className="mb-4 flex justify-center">
          <Link
            to="/home"
            className="frosted hover:bg-white/30 text-white font-semibold py-2 px-4 rounded-lg border border-white/30 transition-all duration-200 hover:scale-105 text-xs sm:text-sm min-h-[44px] flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Home
          </Link>
        </div>
        <div className="frosted rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-frost">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2 drop-shadow-lg">
              ❄️ Quiz System
            </h2>
            <p className="text-white/80 text-xs sm:text-sm">Sign in to continue</p>
          </div>
          
          <form className="space-y-4 sm:space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-white/90 mb-2">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass w-full px-3 sm:px-4 py-3 sm:py-3.5 rounded-lg text-sm sm:text-base text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all bg-white/10 min-h-[44px]"
                  placeholder="Enter your email"
                />
              </div>
              
              <div>
                <label htmlFor="password" className="block text-xs sm:text-sm font-medium text-white/90 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass w-full px-3 sm:px-4 py-3 sm:py-3.5 rounded-lg text-sm sm:text-base text-white placeholder-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all bg-white/10 min-h-[44px]"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 text-xs sm:text-sm text-center py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg backdrop-blur-sm">
                {error}
              </div>
            )}

            <div className="glass-dark rounded-lg p-3 sm:p-4 border border-white/20">
              <p className="text-white/90 text-xs sm:text-sm font-medium mb-2">Demo Credentials:</p>
              <ul className="text-white/70 text-[10px] sm:text-xs space-y-0.5 sm:space-y-1">
                <li>Admin: admin@gmail.com / admin123</li>
                <li>Teacher: teacher@gmail.com / teacher123</li>
                <li>Student: student@gmail.com / student123</li>
              </ul>
            </div>

            <button
              type="submit"
              className="w-full py-3 sm:py-3.5 px-4 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg border border-white/30 transition-all duration-200 backdrop-blur-sm hover:scale-[1.02] active:scale-[0.98] shadow-lg text-sm sm:text-base min-h-[44px]"
            >
              Sign in
            </button>

            <div className="text-center">
              <p className="text-white/70 text-xs sm:text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="text-white font-semibold hover:text-white/80 underline">
                  Register as Student
                </Link>
              </p>
            </div>
          </form>
        </div>
        <div className="mt-4 text-center">
          <p className="text-white/40 text-[10px] sm:text-xs">
            Developed by{' '}
            <span className="text-emerald-400 font-semibold">Raminder Jangao</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
