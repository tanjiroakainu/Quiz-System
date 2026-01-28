import React, { useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';
import SimpleChart from '../shared/SimpleChart';

const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();
  const { quizzes, attempts, classes, students } = useQuiz();

  const myClasses = classes.filter(c => c.teacherId === user?.id);
  const myQuizzes = quizzes.filter(q => q.teacherId === user?.id);
  const myQuizIds = myQuizzes.map(q => q.id);
  const myAttempts = attempts.filter(a => myQuizIds.includes(a.quizId));

  const stats = [
    { name: 'Assigned Classes', value: myClasses.length, gradient: 'from-emerald-500 to-emerald-700' },
    { name: 'My Quizzes', value: myQuizzes.length, gradient: 'from-green-500 to-green-700' },
    { name: 'Total Attempts', value: myAttempts.length, gradient: 'from-diamond-500 to-diamond-700' },
    { name: 'Average Score', value: myAttempts.length > 0 
      ? Math.round(myAttempts.reduce((sum, a) => sum + (a.score / a.totalScore * 100), 0) / myAttempts.length)
      : 0, gradient: 'from-emerald-400 to-emerald-600', suffix: '%' },
  ];

  // Chart data for quizzes per class
  const quizzesPerClass = useMemo(() => {
    return myClasses.map(classItem => {
      const classQuizzes = myQuizzes.filter(q => q.classId === classItem.id);
      return {
        label: classItem.name,
        value: classQuizzes.length,
        trend: classQuizzes.length > 0 ? 'up' as const : undefined,
      };
    }).sort((a, b) => b.value - a.value);
  }, [myClasses, myQuizzes]);

  // Chart data for attempts per quiz
  const attemptsPerQuiz = useMemo(() => {
    return myQuizzes.map(quiz => {
      const quizAttempts = myAttempts.filter(a => a.quizId === quiz.id);
      return {
        label: quiz.title.length > 20 ? quiz.title.substring(0, 20) + '...' : quiz.title,
        value: quizAttempts.length,
        trend: quizAttempts.length > 0 ? 'up' as const : undefined,
      };
    }).sort((a, b) => b.value - a.value).slice(0, 10);
  }, [myQuizzes, myAttempts]);

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 drop-shadow-lg">Teacher Dashboard</h1>
        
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

        {/* Charts Section */}
        {myClasses.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 mb-4 sm:mb-6 lg:mb-8">
            <SimpleChart
              data={quizzesPerClass}
              title="Quizzes per Class"
              color="emerald"
            />
            {myQuizzes.length > 0 && (
              <SimpleChart
                data={attemptsPerQuiz}
                title="Attempts per Quiz (Top 10)"
                color="green"
              />
            )}
          </div>
        )}

        <div className="mb-4 sm:mb-6 lg:mb-8">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-3 sm:mb-4">My Assigned Classes</h2>
          {myClasses.length === 0 ? (
            <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost">
              <p className="text-white/60 text-sm sm:text-base">You haven't been assigned to any classes yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {myClasses.map((classItem) => {
                const classStudents = students.filter(s => classItem.studentIds.includes(s.id));
                const classQuizzes = myQuizzes.filter(q => q.classId === classItem.id);
                return (
                  <div key={classItem.id} className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost hover:scale-105 transition-transform duration-200">
                    <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-2 text-white">{classItem.name}</h3>
                    <p className="text-white/70 mb-3 sm:mb-4 text-xs sm:text-sm">{classItem.description}</p>
                    <div className="text-xs sm:text-sm text-white/60 space-y-1">
                      <div>Students: {classStudents.length}</div>
                      <div>Quizzes: {classQuizzes.length}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:gap-6 lg:grid-cols-2">
          <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-white">My Quizzes</h2>
            {myQuizzes.length === 0 ? (
              <p className="text-white/60 text-sm sm:text-base">You haven't created any quizzes yet.</p>
            ) : (
              <ul className="space-y-2 sm:space-y-3">
                {myQuizzes.slice(0, 5).map((quiz) => (
                  <li key={quiz.id} className="border-b border-white/20 pb-2 sm:pb-3 last:border-0">
                    <div className="font-medium text-white text-sm sm:text-base">{quiz.title}</div>
                    <div className="text-xs sm:text-sm text-white/60">
                      {quiz.className} • {quiz.questions.length} questions • {quiz.duration} min
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-white">Recent Attempts</h2>
            {myAttempts.length === 0 ? (
              <p className="text-white/60 text-sm sm:text-base">No attempts on your quizzes yet.</p>
            ) : (
              <ul className="space-y-2 sm:space-y-3">
                {myAttempts.slice(0, 5).map((attempt) => (
                  <li key={attempt.id} className="border-b border-white/20 pb-2 sm:pb-3 last:border-0">
                    <div className="font-medium text-white text-sm sm:text-base">{attempt.studentName}</div>
                    <div className="text-xs sm:text-sm text-white/60">
                      Score: {attempt.score}/{attempt.totalScore}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TeacherDashboard;
