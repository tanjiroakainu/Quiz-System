import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { QuizProvider } from './context/QuizContext';
import ProtectedRoute from './components/shared/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Unauthorized from './pages/Unauthorized';

// Admin Components
import AdminDashboard from './components/admin/Dashboard';
import AdminClasses from './components/admin/Classes';
import AdminTeachers from './components/admin/Teachers';
import AdminStudents from './components/admin/Students';
import AdminAllQuizzes from './components/admin/AllQuizzes';

// Teacher Components
import TeacherDashboard from './components/teacher/Dashboard';
import TeacherMyQuizzes from './components/teacher/MyQuizzes';
import CreateQuiz from './components/teacher/CreateQuiz';
import ClassPerformance from './components/teacher/ClassPerformance';

// Student Components
import StudentDashboard from './components/student/Dashboard';
import AvailableQuizzes from './components/student/AvailableQuizzes';
import TakeQuiz from './components/student/TakeQuiz';
import StudentResults from './components/student/Results';

const DefaultRoute: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/home" replace />;
  }
  
  return <Navigate to={`/${user?.role}/dashboard`} replace />;
};

const AppRoutes: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/home" element={!isAuthenticated ? <Home /> : <Navigate to="/" replace />} />
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" replace />} />
      <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" replace />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      
      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/classes"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminClasses />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/teachers"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminTeachers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminStudents />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/quizzes"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminAllQuizzes />
          </ProtectedRoute>
        }
      />

      {/* Teacher Routes */}
      <Route
        path="/teacher/dashboard"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <TeacherDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/quizzes"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <TeacherMyQuizzes />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/create-quiz"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <CreateQuiz />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/class-performance"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <ClassPerformance />
          </ProtectedRoute>
        }
      />

      {/* Student Routes */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/quizzes"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <AvailableQuizzes />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/take-quiz/:id"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <TakeQuiz />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/results"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentResults />
          </ProtectedRoute>
        }
      />

      {/* Default Route */}
      <Route path="/" element={<DefaultRoute />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <QuizProvider>
          <AppRoutes />
        </QuizProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
