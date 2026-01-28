import React, { useState, useMemo } from 'react';
import { useQuiz } from '../../context/QuizContext';
import { useAuth } from '../../context/AuthContext';
import Layout from '../shared/Layout';
import SimpleChart from '../shared/SimpleChart';
import { Teacher } from '../../types';

const AdminTeachers: React.FC = () => {
  const { teachers, classes, quizzes, addTeacher } = useQuiz();
  const { createTeacher } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Chart data for classes per teacher
  const classesPerTeacher = useMemo(() => {
    return teachers.map(teacher => {
      const teacherClasses = classes.filter(c => c.teacherId === teacher.id);
      return {
        label: teacher.name,
        value: teacherClasses.length,
        trend: teacherClasses.length > 0 ? 'up' as const : undefined,
      };
    }).sort((a, b) => b.value - a.value);
  }, [teachers, classes]);

  // Chart data for quizzes per teacher
  const quizzesPerTeacher = useMemo(() => {
    return teachers.map(teacher => {
      const teacherQuizzes = quizzes.filter(q => q.teacherId === teacher.id);
      return {
        label: teacher.name,
        value: teacherQuizzes.length,
        trend: teacherQuizzes.length > 0 ? 'up' as const : undefined,
      };
    }).sort((a, b) => b.value - a.value);
  }, [teachers, quizzes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate password
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    // Create teacher account in auth system
    if (!createTeacher(formData.name, formData.email, formData.password)) {
      setError('Email already exists. Please use a different email.');
      return;
    }

    // Add teacher to quiz context
    const newTeacher: Teacher = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
    };
    addTeacher(newTeacher);
    
    setSuccess('Teacher account created successfully!');
    setFormData({ name: '', email: '', password: '' });
    setTimeout(() => {
      setShowForm(false);
      setSuccess('');
    }, 2000);
  };

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white drop-shadow-lg">Teachers Management</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="frosted hover:bg-white/30 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg border border-white/30 transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto"
          >
            {showForm ? 'Cancel' : '+ Add Teacher'}
          </button>
        </div>

        {/* Charts Section */}
        {teachers.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 mb-4 sm:mb-6">
            <SimpleChart
              data={classesPerTeacher}
              title="Classes per Teacher"
              color="emerald"
            />
            <SimpleChart
              data={quizzesPerTeacher}
              title="Quizzes per Teacher"
              color="green"
            />
          </div>
        )}

        {showForm && (
          <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 mb-4 sm:mb-6 border border-white/20 shadow-frost">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-white">Add New Teacher</h2>
            <form onSubmit={handleSubmit}>
              {error && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-200 text-xs sm:text-sm text-center py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg backdrop-blur-sm mb-3 sm:mb-4">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-green-500/20 border border-green-500/50 text-green-200 text-xs sm:text-sm text-center py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg backdrop-blur-sm mb-3 sm:mb-4">
                  {success}
                </div>
              )}
              <div className="mb-3 sm:mb-4">
                <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
                  placeholder="Teacher name"
                  required
                />
              </div>
              <div className="mb-3 sm:mb-4">
                <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
                  placeholder="teacher@example.com"
                  required
                />
              </div>
              <div className="mb-3 sm:mb-4">
                <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
                  placeholder="Password (min. 6 characters)"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto"
              >
                Create Teacher Account
              </button>
            </form>
          </div>
        )}

        {/* Desktop Table View */}
        <div className="hidden md:block frosted rounded-lg sm:rounded-xl overflow-hidden border border-white/20 shadow-frost">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-white/20">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-4 lg:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-4 lg:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                    Email
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {teachers.map((teacher) => (
                  <tr key={teacher.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 lg:px-6 py-3 sm:py-4 whitespace-nowrap text-sm font-medium text-white">
                      {teacher.name}
                    </td>
                    <td className="px-4 lg:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                      {teacher.email}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-3">
          {teachers.length === 0 ? (
            <div className="frosted rounded-lg p-4 text-center border border-white/20 shadow-frost">
              <p className="text-white/60 text-sm">No teachers added yet.</p>
            </div>
          ) : (
            teachers.map((teacher) => (
              <div key={teacher.id} className="frosted rounded-lg p-4 border border-white/20 shadow-frost">
                <div className="font-medium text-white text-sm sm:text-base mb-1">{teacher.name}</div>
                <div className="text-xs sm:text-sm text-white/70">{teacher.email}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AdminTeachers;
