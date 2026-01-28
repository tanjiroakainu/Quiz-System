import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { quizzes, attempts, classes } = useQuiz();

  // Find classes where student is enrolled
  const myClasses = classes.filter(c => c.studentIds.includes(user?.id || ''));
  const myClassIds = myClasses.map(c => c.id);

  const myAttempts = attempts.filter(a => a.studentId === user?.id);
  const availableQuizzes = quizzes.filter(q => 
    myClassIds.includes(q.classId) && !myAttempts.some(a => a.quizId === q.id)
  );

  const stats = [
    { name: 'My Classes', value: myClasses.length, gradient: 'from-emerald-500 to-emerald-700' },
    { name: 'Quizzes Taken', value: myAttempts.length, gradient: 'from-green-500 to-green-700' },
    { name: 'Available Quizzes', value: availableQuizzes.length, gradient: 'from-diamond-500 to-diamond-700' },
    { name: 'Average Score', value: myAttempts.length > 0 
      ? Math.round(myAttempts.reduce((sum, a) => sum + (a.score / a.totalScore * 100), 0) / myAttempts.length)
      : 0, gradient: 'from-emerald-400 to-emerald-600', suffix: '%' },
  ];

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 drop-shadow-lg">Student Dashboard</h1>
        
        <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-4 sm:mb-6 lg:mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className={`frosted bg-gradient-to-br ${stat.gradient} rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 text-white shadow-frost hover:scale-105 transition-transform duration-200`}>
              <div className="text-xl sm:text-2xl lg:text-4xl font-bold mb-1 sm:mb-2">
                {stat.value}{stat.suffix || ''}
              </div>
              <div className="text-[10px] sm:text-xs lg:text-sm opacity-90 font-medium leading-tight">{stat.name}</div>
            </div>
          ))}
        </div>

        {myClasses.length > 0 && (
          <div className="mb-4 sm:mb-6 lg:mb-8">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-3 sm:mb-4">My Classes</h2>
            <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {myClasses.map((classItem) => {
                const classQuizzes = quizzes.filter(q => q.classId === classItem.id);
                return (
                  <div key={classItem.id} className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost hover:scale-105 transition-transform duration-200">
                    <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-2 text-white">{classItem.name}</h3>
                    <p className="text-white/70 mb-3 sm:mb-4 text-xs sm:text-sm">{classItem.description}</p>
                    <div className="text-xs sm:text-sm text-white/60">
                      <div>Teacher: {classItem.teacherName}</div>
                      <div>Quizzes: {classQuizzes.length}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:gap-6 lg:grid-cols-2">
          <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost">
            <div className="flex justify-between items-center mb-3 sm:mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-white">Available Quizzes</h2>
              <Link
                to="/student/quizzes"
                className="text-white/80 hover:text-white text-xs sm:text-sm font-medium transition-colors"
              >
                View All →
              </Link>
            </div>
            {availableQuizzes.length === 0 ? (
              <p className="text-white/60 text-sm sm:text-base">No quizzes available at the moment.</p>
            ) : (
              <ul className="space-y-2 sm:space-y-3">
                {availableQuizzes.slice(0, 5).map((quiz) => (
                  <li key={quiz.id} className="border-b border-white/20 pb-2 sm:pb-3 last:border-0">
                    <div className="font-medium text-white text-sm sm:text-base">{quiz.title}</div>
                    <div className="text-xs sm:text-sm text-white/60">
                      {quiz.questions.length} questions • {quiz.duration} min
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost">
            <div className="flex justify-between items-center mb-3 sm:mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-white">Recent Results</h2>
              <Link
                to="/student/results"
                className="text-white/80 hover:text-white text-xs sm:text-sm font-medium transition-colors"
              >
                View All →
              </Link>
            </div>
            {myAttempts.length === 0 ? (
              <p className="text-white/60 text-sm sm:text-base">You haven't taken any quizzes yet.</p>
            ) : (
              <ul className="space-y-2 sm:space-y-3">
                {myAttempts.slice(0, 5).map((attempt) => {
                  const quiz = quizzes.find(q => q.id === attempt.quizId);
                  return (
                    <li key={attempt.id} className="border-b border-white/20 pb-2 sm:pb-3 last:border-0">
                      <div className="font-medium text-white text-sm sm:text-base">{quiz?.title || 'Unknown Quiz'}</div>
                      <div className="text-xs sm:text-sm text-white/60">
                        Score: {attempt.score}/{attempt.totalScore} ({Math.round(attempt.score / attempt.totalScore * 100)}%)
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default StudentDashboard;
