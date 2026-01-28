import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';

const AvailableQuizzes: React.FC = () => {
  const { user } = useAuth();
  const { quizzes, attempts, classes } = useQuiz();

  // Find classes where student is enrolled
  const myClasses = classes.filter(c => c.studentIds.includes(user?.id || ''));
  const myClassIds = myClasses.map(c => c.id);

  // Filter quizzes: must be in student's classes and not yet attempted
  const myAttempts = attempts.filter(a => a.studentId === user?.id);
  const availableQuizzes = quizzes.filter(q => 
    myClassIds.includes(q.classId) && !myAttempts.some(a => a.quizId === q.id)
  );

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">Available Quizzes</h1>

        {availableQuizzes.length === 0 ? (
          <div className="frosted rounded-lg sm:rounded-xl p-6 sm:p-8 text-center border border-white/20 shadow-frost">
            <p className="text-white/80 text-sm sm:text-base">No quizzes available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {availableQuizzes.map((quiz) => (
              <div key={quiz.id} className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost hover:scale-105 transition-transform duration-200">
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-2 text-white">{quiz.title}</h3>
                <p className="text-white/70 mb-3 sm:mb-4 text-xs sm:text-sm">{quiz.description}</p>
                <div className="text-xs sm:text-sm text-white/60 mb-3 sm:mb-4 space-y-1">
                  <div>Class: {quiz.className}</div>
                  <div>Teacher: {quiz.teacherName}</div>
                  <div>Questions: {quiz.questions.length}</div>
                  <div>Duration: {quiz.duration} minutes</div>
                </div>
                <Link
                  to={`/student/take-quiz/${quiz.id}`}
                  className="block w-full text-center bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-2.5 sm:py-2 px-4 rounded-lg transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] flex items-center justify-center"
                >
                  Take Quiz
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AvailableQuizzes;
