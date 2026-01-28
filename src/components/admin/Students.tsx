import React, { useState, useMemo } from 'react';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';
import SimpleChart from '../shared/SimpleChart';
import { Student } from '../../types';

const AdminStudents: React.FC = () => {
  const { students, attempts, addStudent } = useQuiz();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  // Chart data for quizzes taken per student
  const quizzesTakenPerStudent = useMemo(() => {
    return students.map(student => {
      const studentAttempts = attempts.filter(a => a.studentId === student.id);
      return {
        label: student.name,
        value: studentAttempts.length,
        trend: studentAttempts.length > 0 ? 'up' as const : undefined,
      };
    }).sort((a, b) => b.value - a.value).slice(0, 10); // Top 10 students
  }, [students, attempts]);

  // Chart data for average scores per student
  const averageScoresPerStudent = useMemo(() => {
    return students.map(student => {
      const studentAttempts = attempts.filter(a => a.studentId === student.id);
      if (studentAttempts.length === 0) return null;
      const avgScore = Math.round(
        studentAttempts.reduce((sum, a) => sum + (a.score / a.totalScore * 100), 0) / studentAttempts.length
      );
      return {
        label: student.name,
        value: avgScore,
        trend: avgScore >= 80 ? 'up' as const : avgScore < 60 ? 'down' as const : undefined,
      };
    }).filter(Boolean).sort((a, b) => (b?.value || 0) - (a?.value || 0)).slice(0, 10) as Array<{label: string; value: number; trend?: 'up' | 'down'}>;
  }, [students, attempts]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newStudent: Student = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
    };
    addStudent(newStudent);
    setFormData({ name: '', email: '' });
    setShowForm(false);
  };

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white drop-shadow-lg">Students Management</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="frosted hover:bg-white/30 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg border border-white/30 transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto"
          >
            {showForm ? 'Cancel' : '+ Add Student'}
          </button>
        </div>

        {/* Charts Section */}
        {students.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 mb-4 sm:mb-6">
            <SimpleChart
              data={quizzesTakenPerStudent}
              title="Quizzes Taken per Student (Top 10)"
              color="emerald"
            />
            <SimpleChart
              data={averageScoresPerStudent}
              title="Average Scores per Student (Top 10)"
              color="green"
            />
          </div>
        )}

        {showForm && (
          <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 mb-4 sm:mb-6 border border-white/20 shadow-frost">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-white">Add New Student</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3 sm:mb-4">
                <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
                  placeholder="Student name"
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
                  placeholder="student@example.com"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-diamond-500 to-diamond-600 hover:from-diamond-600 hover:to-diamond-700 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto"
              >
                Add Student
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
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 lg:px-6 py-3 sm:py-4 whitespace-nowrap text-sm font-medium text-white">
                      {student.name}
                    </td>
                    <td className="px-4 lg:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                      {student.email}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-3">
          {students.length === 0 ? (
            <div className="frosted rounded-lg p-4 text-center border border-white/20 shadow-frost">
              <p className="text-white/60 text-sm">No students added yet.</p>
            </div>
          ) : (
            students.map((student) => (
              <div key={student.id} className="frosted rounded-lg p-4 border border-white/20 shadow-frost">
                <div className="font-medium text-white text-sm sm:text-base mb-1">{student.name}</div>
                <div className="text-xs sm:text-sm text-white/70">{student.email}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AdminStudents;
