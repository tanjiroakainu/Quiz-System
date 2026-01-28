import React, { useMemo } from 'react';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';
import SimpleChart from '../shared/SimpleChart';

const AdminDashboard: React.FC = () => {
  const { quizzes, attempts, teachers, students, classes } = useQuiz();

  // Calculate trends (mock data - in real app, compare with previous period)
  const quizTrend = useMemo(() => {
    const recentQuizzes = quizzes.filter(q => {
      const created = new Date(q.createdAt);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return created > weekAgo;
    });
    return recentQuizzes.length > quizzes.length / 2 ? 'up' : 'down';
  }, [quizzes]);

  const attemptTrend = useMemo(() => {
    const recentAttempts = attempts.filter(a => {
      const completed = new Date(a.completedAt);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return completed > weekAgo;
    });
    return recentAttempts.length > attempts.length / 2 ? 'up' : 'down';
  }, [attempts]);

  const stats = [
    { name: 'Total Quizzes', value: quizzes.length, gradient: 'from-emerald-500 to-emerald-700', trend: quizTrend },
    { name: 'Total Teachers', value: teachers.length, gradient: 'from-green-500 to-green-700' },
    { name: 'Total Students', value: students.length, gradient: 'from-diamond-500 to-diamond-700' },
    { name: 'Quiz Attempts', value: attempts.length, gradient: 'from-emerald-400 to-emerald-600', trend: attemptTrend },
  ];

  // Chart data for trends
  const weeklyQuizzes = useMemo(() => {
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    return weeks.map((week, index) => ({
      label: week,
      value: Math.floor(quizzes.length / 4) + (index === weeks.length - 1 ? quizzes.length % 4 : 0),
      trend: (index === weeks.length - 1 ? quizTrend : undefined) as 'up' | 'down' | undefined,
    }));
  }, [quizzes.length, quizTrend]);

  const weeklyAttempts = useMemo(() => {
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    return weeks.map((week, index) => ({
      label: week,
      value: Math.floor(attempts.length / 4) + (index === weeks.length - 1 ? attempts.length % 4 : 0),
      trend: (index === weeks.length - 1 ? attemptTrend : undefined) as 'up' | 'down' | undefined,
    }));
  }, [attempts.length, attemptTrend]);

  const classDistribution = useMemo(() => {
    return classes.map(cls => ({
      label: cls.name,
      value: cls.studentIds.length,
    }));
  }, [classes]);

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 drop-shadow-lg">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-6 sm:mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className={`frosted bg-gradient-to-br ${stat.gradient} rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 text-white shadow-frost hover:scale-105 transition-transform duration-200`}>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2">{stat.value}</div>
              <div className="text-xs sm:text-sm opacity-90 font-medium">{stat.name}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 mb-6 sm:mb-8">
          <SimpleChart
            data={weeklyQuizzes}
            title="Quizzes Created (Weekly)"
            color="emerald"
          />
          <SimpleChart
            data={weeklyAttempts}
            title="Quiz Attempts (Weekly)"
            color="green"
          />
        </div>

        {classDistribution.length > 0 && (
          <div className="mb-6 sm:mb-8">
            <SimpleChart
              data={classDistribution}
              title="Students per Class"
              color="diamond"
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
          <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-white">Recent Quizzes</h2>
            {quizzes.length === 0 ? (
              <p className="text-white/60 text-sm sm:text-base">No quizzes created yet.</p>
            ) : (
              <ul className="space-y-2 sm:space-y-3">
                {quizzes.slice(0, 5).map((quiz) => (
                  <li key={quiz.id} className="border-b border-white/20 pb-2 sm:pb-3 last:border-0">
                    <div className="font-medium text-white text-sm sm:text-base">{quiz.title}</div>
                    <div className="text-xs sm:text-sm text-white/60">By {quiz.teacherName}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-white">Recent Attempts</h2>
            {attempts.length === 0 ? (
              <p className="text-white/60 text-sm sm:text-base">No quiz attempts yet.</p>
            ) : (
              <ul className="space-y-2 sm:space-y-3">
                {attempts.slice(0, 5).map((attempt) => (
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

export default AdminDashboard;
