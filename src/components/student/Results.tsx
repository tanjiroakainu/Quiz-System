import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';

const StudentResults: React.FC = () => {
  const { user } = useAuth();
  const { quizzes, attempts } = useQuiz();

  const myAttempts = attempts.filter(a => a.studentId === user?.id);

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">My Results</h1>

        {myAttempts.length === 0 ? (
          <div className="frosted rounded-lg sm:rounded-xl p-6 sm:p-8 text-center border border-white/20 shadow-frost">
            <p className="text-white/80 text-sm sm:text-base">You haven't taken any quizzes yet.</p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden lg:block frosted rounded-lg sm:rounded-xl overflow-hidden border border-white/20 shadow-frost">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-white/20">
                  <thead className="bg-white/10">
                    <tr>
                      <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                        Quiz Title
                      </th>
                      <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                        Score
                      </th>
                      <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                        Percentage
                      </th>
                      <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                        Completed At
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {myAttempts.map((attempt) => {
                      const quiz = quizzes.find(q => q.id === attempt.quizId);
                      const percentage = Math.round((attempt.score / attempt.totalScore) * 100);
                      return (
                        <tr key={attempt.id} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm font-medium text-white">
                            {quiz?.title || 'Unknown Quiz'}
                          </td>
                          <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                            {attempt.score}/{attempt.totalScore}
                          </td>
                          <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                            <span className={`font-semibold ${
                              percentage >= 80 ? 'text-green-300' :
                              percentage >= 60 ? 'text-yellow-300' :
                              'text-red-300'
                            }`}>
                              {percentage}%
                            </span>
                          </td>
                          <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                            {new Date(attempt.completedAt).toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile/Tablet Card View */}
            <div className="lg:hidden space-y-3 sm:space-y-4">
              {myAttempts.map((attempt) => {
                const quiz = quizzes.find(q => q.id === attempt.quizId);
                const percentage = Math.round((attempt.score / attempt.totalScore) * 100);
                return (
                  <div key={attempt.id} className="frosted rounded-lg p-4 sm:p-5 border border-white/20 shadow-frost">
                    <h3 className="text-base sm:text-lg font-semibold text-white mb-2">{quiz?.title || 'Unknown Quiz'}</h3>
                    <div className="space-y-1.5 text-xs sm:text-sm text-white/70">
                      <div className="flex justify-between">
                        <span>Score:</span>
                        <span className="font-medium">{attempt.score}/{attempt.totalScore}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Percentage:</span>
                        <span className={`font-semibold ${
                          percentage >= 80 ? 'text-green-300' :
                          percentage >= 60 ? 'text-yellow-300' :
                          'text-red-300'
                        }`}>
                          {percentage}%
                        </span>
                      </div>
                      <div className="text-white/60 pt-1 border-t border-white/20">
                        {new Date(attempt.completedAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};

export default StudentResults;
