import React from 'react';
import { Link } from 'react-router-dom';
import FloatingParticles from '../components/shared/FloatingParticles';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <FloatingParticles />
      <div className="relative z-10">
        <nav className="frosted border-b border-white/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-xl sm:text-2xl font-bold text-white drop-shadow-lg">💎 Quiz System</h1>
              <div className="flex gap-3 sm:gap-4">
                <Link
                  to="/login"
                  className="glass hover:bg-white/20 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 border border-white/30 text-sm sm:text-base min-h-[44px] flex items-center justify-center"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] flex items-center justify-center"
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">
              💎 Online Quiz System
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-white/80 mb-6 sm:mb-8 max-w-3xl mx-auto">
              A comprehensive platform for creating, managing, and taking quizzes
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:scale-105 text-base sm:text-lg min-h-[44px] flex items-center justify-center"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="frosted hover:bg-white/30 text-white font-semibold py-3 px-8 rounded-lg border border-white/30 transition-all duration-200 hover:scale-105 text-base sm:text-lg min-h-[44px] flex items-center justify-center"
              >
                Sign In
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
            <div className="frosted rounded-xl p-6 sm:p-8 border border-white/20 shadow-frost">
              <div className="text-4xl mb-4">👨‍💼</div>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">For Administrators</h3>
              <ul className="text-white/80 text-sm sm:text-base space-y-2">
                <li>• Manage teachers and students</li>
                <li>• Create and assign classes</li>
                <li>• Monitor all quiz activities</li>
                <li>• View comprehensive analytics</li>
                <li>• Track student performance</li>
              </ul>
            </div>

            <div className="frosted rounded-xl p-6 sm:p-8 border border-white/20 shadow-frost">
              <div className="text-4xl mb-4">👩‍🏫</div>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">For Teachers</h3>
              <ul className="text-white/80 text-sm sm:text-base space-y-2">
                <li>• View assigned classes</li>
                <li>• Create quizzes for your classes</li>
                <li>• Set time limits and scoring</li>
                <li>• Review student submissions</li>
                <li>• Track class performance</li>
              </ul>
            </div>

            <div className="frosted rounded-xl p-6 sm:p-8 border border-white/20 shadow-frost md:col-span-2 lg:col-span-1">
              <div className="text-4xl mb-4">👨‍🎓</div>
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">For Students</h3>
              <ul className="text-white/80 text-sm sm:text-base space-y-2">
                <li>• Register and join classes</li>
                <li>• Take quizzes assigned to you</li>
                <li>• View your results instantly</li>
                <li>• Track your progress</li>
                <li>• See your class performance</li>
              </ul>
            </div>
          </div>

          <div className="frosted rounded-xl p-6 sm:p-8 lg:p-10 border border-white/20 shadow-frost mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 sm:mb-8 text-center">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl sm:text-3xl font-bold text-white">
                  1
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Register</h3>
                <p className="text-white/70 text-sm sm:text-base">
                  Students register for an account to access the quiz system
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl sm:text-3xl font-bold text-white">
                  2
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Get Assigned</h3>
                <p className="text-white/70 text-sm sm:text-base">
                  Administrators create classes and assign teachers and students
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl sm:text-3xl font-bold text-white">
                  3
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Create Quizzes</h3>
                <p className="text-white/70 text-sm sm:text-base">
                  Teachers create quizzes for their assigned classes with questions and time limits
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl sm:text-3xl font-bold text-white">
                  4
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Take & Review</h3>
                <p className="text-white/70 text-sm sm:text-base">
                  Students take quizzes and instantly see results, while teachers review submissions
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">Ready to Get Started?</h2>
            <p className="text-white/80 mb-6 sm:mb-8 text-base sm:text-lg">
              Join thousands of students and teachers using our platform
            </p>
            <Link
              to="/register"
              className="inline-block bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:scale-105 text-base sm:text-lg min-h-[44px]"
            >
              Register Now
            </Link>
          </div>
        </main>

        <footer className="relative z-10 border-t border-white/20 mt-12 sm:mt-16 lg:mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="text-center">
              <p className="text-white/60 text-xs sm:text-sm mb-2">
                Developed by{' '}
                <span className="text-emerald-400 font-semibold">Raminder Jangao</span>
              </p>
              <p className="text-white/40 text-[10px] sm:text-xs">
                © {new Date().getFullYear()} Quiz System. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;
