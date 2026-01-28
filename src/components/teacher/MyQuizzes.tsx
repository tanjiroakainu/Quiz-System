import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';
import SimpleChart from '../shared/SimpleChart';

const TeacherMyQuizzes: React.FC = () => {
  const { user } = useAuth();
  const { quizzes, attempts, deleteQuiz } = useQuiz();

  const myQuizzes = quizzes.filter(q => q.teacherId === user?.id);
  const myQuizIds = myQuizzes.map(q => q.id);
  const myAttempts = attempts.filter(a => myQuizIds.includes(a.quizId));

  // Chart data for attempts per quiz
  const attemptsPerQuiz = useMemo(() => {
    return myQuizzes.map(quiz => {
      const quizAttempts = myAttempts.filter(a => a.quizId === quiz.id);
      return {
        label: quiz.title.length > 25 ? quiz.title.substring(0, 25) + '...' : quiz.title,
        value: quizAttempts.length,
        trend: quizAttempts.length > 0 ? 'up' as const : undefined,
      };
    }).sort((a, b) => b.value - a.value);
  }, [myQuizzes, myAttempts]);

  // Chart data for questions per quiz
  const questionsPerQuiz = useMemo(() => {
    return myQuizzes.map(quiz => ({
      label: quiz.title.length > 25 ? quiz.title.substring(0, 25) + '...' : quiz.title,
      value: quiz.questions.length,
      trend: quiz.questions.length > 5 ? 'up' as const : undefined,
    })).sort((a, b) => b.value - a.value);
  }, [myQuizzes]);

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white drop-shadow-lg">My Quizzes</h1>
          <Link
            to="/teacher/create-quiz"
            className="frosted hover:bg-white/30 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg border border-white/30 transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto flex items-center justify-center"
          >
            + Create New Quiz
          </Link>
        </div>

        {/* Charts Section */}
        {myQuizzes.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 mb-4 sm:mb-6">
            <SimpleChart
              data={attemptsPerQuiz}
              title="Attempts per Quiz"
              color="emerald"
            />
            <SimpleChart
              data={questionsPerQuiz}
              title="Questions per Quiz"
              color="green"
            />
          </div>
        )}

        {myQuizzes.length === 0 ? (
          <div className="frosted rounded-lg sm:rounded-xl p-6 sm:p-8 text-center border border-white/20 shadow-frost">
            <p className="text-white/80 mb-4 text-sm sm:text-base">You haven't created any quizzes yet.</p>
            <Link
              to="/teacher/create-quiz"
              className="inline-block frosted hover:bg-white/30 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg border border-white/30 transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px]"
            >
              Create Your First Quiz
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {myQuizzes.map((quiz) => (
              <div key={quiz.id} className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost hover:scale-105 transition-transform duration-200">
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-2 text-white">{quiz.title}</h3>
                <p className="text-white/70 mb-3 sm:mb-4 text-xs sm:text-sm">{quiz.description}</p>
                <div className="text-xs sm:text-sm text-white/60 mb-3 sm:mb-4 space-y-1">
                  <div>Class: {quiz.className}</div>
                  <div>Questions: {quiz.questions.length}</div>
                  <div>Duration: {quiz.duration} minutes</div>
                  <div className="hidden sm:block">Created: {new Date(quiz.createdAt).toLocaleDateString()}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => deleteQuiz(quiz.id)}
                    className="flex-1 bg-gradient-to-r from-red-500/80 to-red-600/80 hover:from-red-600 hover:to-red-700 text-white font-semibold py-2.5 sm:py-2 px-4 rounded-lg text-xs sm:text-sm transition-all duration-200 hover:scale-105 min-h-[44px]"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default TeacherMyQuizzes;
