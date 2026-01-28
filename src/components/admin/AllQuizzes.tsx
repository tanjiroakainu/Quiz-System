import React, { useMemo } from 'react';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';
import SimpleChart from '../shared/SimpleChart';

const AdminAllQuizzes: React.FC = () => {
  const { quizzes, attempts } = useQuiz();

  // Chart data for attempts per quiz
  const attemptsPerQuiz = useMemo(() => {
    return quizzes.map(quiz => {
      const quizAttempts = attempts.filter(a => a.quizId === quiz.id);
      return {
        label: quiz.title.length > 20 ? quiz.title.substring(0, 20) + '...' : quiz.title,
        value: quizAttempts.length,
        trend: quizAttempts.length > 0 ? 'up' as const : undefined,
      };
    }).sort((a, b) => b.value - a.value).slice(0, 10); // Top 10 quizzes
  }, [quizzes, attempts]);

  // Chart data for average scores per quiz
  const averageScoresPerQuiz = useMemo(() => {
    return quizzes.map(quiz => {
      const quizAttempts = attempts.filter(a => a.quizId === quiz.id);
      if (quizAttempts.length === 0) return null;
      const avgScore = Math.round(
        quizAttempts.reduce((sum, a) => sum + (a.score / a.totalScore * 100), 0) / quizAttempts.length
      );
      return {
        label: quiz.title.length > 20 ? quiz.title.substring(0, 20) + '...' : quiz.title,
        value: avgScore,
        trend: avgScore >= 80 ? 'up' as const : avgScore < 60 ? 'down' as const : undefined,
      };
    }).filter(Boolean).sort((a, b) => (b?.value || 0) - (a?.value || 0)).slice(0, 10) as Array<{label: string; value: number; trend?: 'up' | 'down'}>;
  }, [quizzes, attempts]);

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">All Quizzes</h1>

        {/* Charts Section */}
        {quizzes.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 mb-4 sm:mb-6">
            <SimpleChart
              data={attemptsPerQuiz}
              title="Attempts per Quiz (Top 10)"
              color="emerald"
            />
            <SimpleChart
              data={averageScoresPerQuiz}
              title="Average Scores per Quiz (Top 10)"
              color="green"
            />
          </div>
        )}

        {/* Desktop Table View */}
        <div className="hidden lg:block frosted rounded-lg sm:rounded-xl overflow-hidden border border-white/20 shadow-frost">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-white/20">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                    Class
                  </th>
                  <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                    Teacher
                  </th>
                  <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                    Questions
                  </th>
                  <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                    Created
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {quizzes.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-white/60">
                      No quizzes available
                    </td>
                  </tr>
                ) : (
                  quizzes.map((quiz) => (
                    <tr key={quiz.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm font-medium text-white">
                        {quiz.title}
                      </td>
                      <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                        {quiz.className}
                      </td>
                      <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                        {quiz.teacherName}
                      </td>
                      <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                        {quiz.questions.length}
                      </td>
                      <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                        {quiz.duration} min
                      </td>
                      <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                        {new Date(quiz.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden space-y-3 sm:space-y-4">
          {quizzes.length === 0 ? (
            <div className="frosted rounded-lg p-6 sm:p-8 text-center border border-white/20 shadow-frost">
              <p className="text-white/60 text-sm sm:text-base">No quizzes available</p>
            </div>
          ) : (
            quizzes.map((quiz) => (
              <div key={quiz.id} className="frosted rounded-lg p-4 sm:p-5 border border-white/20 shadow-frost">
                <h3 className="text-base sm:text-lg font-semibold text-white mb-2">{quiz.title}</h3>
                <div className="space-y-1.5 text-xs sm:text-sm text-white/70">
                  <div>Class: {quiz.className}</div>
                  <div>Teacher: {quiz.teacherName}</div>
                  <div className="flex justify-between">
                    <span>Questions: {quiz.questions.length}</span>
                    <span>Duration: {quiz.duration} min</span>
                  </div>
                  <div className="text-white/60">Created: {new Date(quiz.createdAt).toLocaleDateString()}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AdminAllQuizzes;
