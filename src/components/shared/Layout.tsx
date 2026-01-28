import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const NavLinks = () => {
    if (user?.role === 'admin') {
      return (
        <>
          <Link to="/admin/dashboard" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            Dashboard
          </Link>
          <Link to="/admin/classes" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            Classes
          </Link>
          <Link to="/admin/teachers" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            Teachers
          </Link>
          <Link to="/admin/students" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            Students
          </Link>
          <Link to="/admin/quizzes" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            All Quizzes
          </Link>
        </>
      );
    }
    if (user?.role === 'teacher') {
      return (
        <>
          <Link to="/teacher/dashboard" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            Dashboard
          </Link>
          <Link to="/teacher/quizzes" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            My Quizzes
          </Link>
          <Link to="/teacher/create-quiz" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            Create Quiz
          </Link>
          <Link to="/teacher/class-performance" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            Class Performance
          </Link>
        </>
      );
    }
    if (user?.role === 'student') {
      return (
        <>
          <Link to="/student/dashboard" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            Dashboard
          </Link>
          <Link to="/student/quizzes" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            Available Quizzes
          </Link>
          <Link to="/student/results" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-all">
            My Results
          </Link>
        </>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen">
      <nav className="frosted sticky top-0 z-50 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center flex-1">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-white drop-shadow-lg">❄️ Quiz System</h1>
              </div>
              <div className="hidden md:ml-6 md:flex md:space-x-1 lg:space-x-4">
                {user?.role === 'admin' && (
                  <>
                    <Link to="/admin/dashboard" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      Dashboard
                    </Link>
                    <Link to="/admin/classes" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      Classes
                    </Link>
                    <Link to="/admin/teachers" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      Teachers
                    </Link>
                    <Link to="/admin/students" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      Students
                    </Link>
                    <Link to="/admin/quizzes" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      Quizzes
                    </Link>
                  </>
                )}
                {user?.role === 'teacher' && (
                  <>
                    <Link to="/teacher/dashboard" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      Dashboard
                    </Link>
                    <Link to="/teacher/quizzes" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      My Quizzes
                    </Link>
                    <Link to="/teacher/create-quiz" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      Create Quiz
                    </Link>
                    <Link to="/teacher/class-performance" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      Class Performance
                    </Link>
                  </>
                )}
                {user?.role === 'student' && (
                  <>
                    <Link to="/student/dashboard" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      Dashboard
                    </Link>
                    <Link to="/student/quizzes" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      Quizzes
                    </Link>
                    <Link to="/student/results" className="text-white/90 hover:text-white hover:border-white/50 inline-flex items-center px-2 lg:px-3 pt-1 border-b-2 border-transparent text-xs sm:text-sm font-medium transition-all">
                      Results
                    </Link>
                  </>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
              <span className="hidden sm:inline text-white/90 text-xs sm:text-sm font-medium">
                <span className="hidden lg:inline">{user?.name} </span>
                <span className="text-white/60">({user?.role})</span>
              </span>
              <button
                onClick={handleLogout}
                className="glass hover:bg-white/20 text-white font-semibold py-2 px-3 sm:px-4 rounded-lg transition-all duration-200 border border-white/30 text-xs sm:text-sm min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <span className="hidden sm:inline">Logout</span>
                <span className="sm:hidden">Out</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden glass hover:bg-white/20 text-white p-2 rounded-lg border border-white/30 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Toggle menu"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/20 bg-white/5 backdrop-blur-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <NavLinks />
            </div>
          </div>
        )}
      </nav>
      <main className="max-w-7xl mx-auto py-4 sm:py-6 px-3 sm:px-4 lg:px-6 xl:px-8">
        {children}
      </main>
      <footer className="border-t border-white/20 mt-8 sm:mt-12">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 py-4 sm:py-6">
          <div className="text-center">
            <p className="text-white/40 text-[10px] sm:text-xs">
              Developed by{' '}
              <span className="text-emerald-400 font-semibold">Raminder Jangao</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
