import React, { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';
import SimpleChart from '../shared/SimpleChart';

const ClassPerformance: React.FC = () => {
  const { user } = useAuth();
  const { classes, quizzes, attempts, students } = useQuiz();
  const [selectedClassId, setSelectedClassId] = useState<string>('');

  const myClasses = classes.filter(c => c.teacherId === user?.id);
  const selectedClass = myClasses.find(c => c.id === selectedClassId);

  // Get all quizzes for the selected class
  const classQuizzes = selectedClass
    ? quizzes.filter(q => q.classId === selectedClass.id && q.teacherId === user?.id)
    : [];

  // Get all attempts for quizzes in this class
  const classAttempts = selectedClass
    ? attempts.filter(a => classQuizzes.some(q => q.id === a.quizId))
    : [];

  // Get students in the selected class
  const classStudents = selectedClass
    ? students.filter(s => selectedClass.studentIds.includes(s.id))
    : [];

  // Calculate student performance
  const studentPerformance = classStudents.map(student => {
    const studentAttempts = classAttempts.filter(a => a.studentId === student.id);
    const totalQuizzes = classQuizzes.length;
    const completedQuizzes = studentAttempts.length;
    const totalScore = studentAttempts.reduce((sum, a) => sum + a.score, 0);
    const totalPossible = studentAttempts.reduce((sum, a) => sum + a.totalScore, 0);
    const averageScore = totalPossible > 0 ? Math.round((totalScore / totalPossible) * 100) : 0;

    // Get detailed quiz scores
    const quizScores = classQuizzes.map(quiz => {
      const attempt = studentAttempts.find(a => a.quizId === quiz.id);
      if (!attempt) return null;
      return {
        quizTitle: quiz.title,
        score: attempt.score,
        totalScore: attempt.totalScore,
        percentage: Math.round((attempt.score / attempt.totalScore) * 100),
        completedAt: attempt.completedAt,
      };
    }).filter(Boolean);

    return {
      student,
      completedQuizzes,
      totalQuizzes,
      averageScore,
      quizScores,
      totalScore,
      totalPossible,
    };
  });

  // Chart data for student average scores
  const studentScoresChart = useMemo(() => {
    if (!selectedClass) return [];
    return studentPerformance.map(perf => ({
      label: perf.student.name.length > 15 ? perf.student.name.substring(0, 15) + '...' : perf.student.name,
      value: perf.averageScore,
      trend: perf.averageScore >= 80 ? 'up' as const : perf.averageScore < 60 ? 'down' as const : undefined,
    })).sort((a, b) => b.value - a.value);
  }, [selectedClass, studentPerformance]);

  // Chart data for quiz completion rates
  const quizCompletionChart = useMemo(() => {
    if (!selectedClass) return [];
    return classQuizzes.map(quiz => {
      const completed = classAttempts.filter(a => a.quizId === quiz.id).length;
      const totalStudents = classStudents.length;
      const completionRate = totalStudents > 0 ? Math.round((completed / totalStudents) * 100) : 0;
      return {
        label: quiz.title.length > 20 ? quiz.title.substring(0, 20) + '...' : quiz.title,
        value: completionRate,
        trend: completionRate >= 80 ? 'up' as const : completionRate < 50 ? 'down' as const : undefined,
      };
    }).sort((a, b) => b.value - a.value);
  }, [selectedClass, classQuizzes, classAttempts, classStudents]);

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">
          Class Performance & Student Scores
        </h1>

        {myClasses.length === 0 ? (
          <div className="frosted rounded-lg sm:rounded-xl p-6 sm:p-8 text-center border border-white/20 shadow-frost">
            <p className="text-white/80 text-sm sm:text-base">
              You haven't been assigned to any classes yet. Please contact an administrator.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4 sm:mb-6">
              <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                Select Class
              </label>
              <select
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="glass w-full sm:w-auto py-2.5 sm:py-2 px-3 sm:px-4 text-sm sm:text-base text-white rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
              >
                <option value="" className="bg-ash-800 text-white">Select a class</option>
                {myClasses.map(classItem => (
                  <option key={classItem.id} value={classItem.id} className="bg-ash-800 text-white">
                    {classItem.name}
                  </option>
                ))}
              </select>
            </div>

            {selectedClass && (
              <div className="space-y-4 sm:space-y-6">
                {/* Charts Section */}
                {studentPerformance.length > 0 && (
                  <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
                    <SimpleChart
                      data={studentScoresChart}
                      title="Student Average Scores"
                      color="emerald"
                    />
                    {classQuizzes.length > 0 && (
                      <SimpleChart
                        data={quizCompletionChart}
                        title="Quiz Completion Rates (%)"
                        color="green"
                      />
                    )}
                  </div>
                )}

                {/* Class Overview */}
                <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost">
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3 sm:mb-4">
                    {selectedClass.name}
                  </h2>
                  <p className="text-white/70 mb-3 sm:mb-4 text-sm sm:text-base">{selectedClass.description}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                    <div>
                      <div className="text-xs sm:text-sm text-white/60">Total Students</div>
                      <div className="text-lg sm:text-xl font-bold text-white">{classStudents.length}</div>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm text-white/60">Total Quizzes</div>
                      <div className="text-lg sm:text-xl font-bold text-white">{classQuizzes.length}</div>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm text-white/60">Total Attempts</div>
                      <div className="text-lg sm:text-xl font-bold text-white">{classAttempts.length}</div>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm text-white/60">Avg Score</div>
                      <div className="text-lg sm:text-xl font-bold text-white">
                        {classAttempts.length > 0
                          ? Math.round(
                              classAttempts.reduce((sum, a) => sum + (a.score / a.totalScore * 100), 0) /
                                classAttempts.length
                            )
                          : 0}
                        %
                      </div>
                    </div>
                  </div>
                </div>

                {/* Student Performance Table */}
                {studentPerformance.length > 0 ? (
                  <div className="frosted rounded-lg sm:rounded-xl overflow-hidden border border-white/20 shadow-frost">
                    {/* Desktop Table View */}
                    <div className="hidden lg:block overflow-x-auto">
                      <table className="min-w-full divide-y divide-white/20">
                        <thead className="bg-white/10">
                          <tr>
                            <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                              Student Name
                            </th>
                            <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                              Completed
                            </th>
                            <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                              Average Score
                            </th>
                            <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                              Total Score
                            </th>
                            <th className="px-4 xl:px-6 py-3 sm:py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                              Details
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          {studentPerformance.map((performance) => (
                            <tr key={performance.student.id} className="hover:bg-white/5 transition-colors">
                              <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm font-medium text-white">
                                {performance.student.name}
                              </td>
                              <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                                {performance.completedQuizzes}/{performance.totalQuizzes}
                              </td>
                              <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm">
                                <span
                                  className={`font-semibold ${
                                    performance.averageScore >= 80
                                      ? 'text-emerald-400'
                                      : performance.averageScore >= 60
                                      ? 'text-yellow-400'
                                      : 'text-red-400'
                                  }`}
                                >
                                  {performance.averageScore}%
                                </span>
                              </td>
                              <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                                {performance.totalScore}/{performance.totalPossible}
                              </td>
                              <td className="px-4 xl:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-white/70">
                                {performance.quizScores.length > 0 ? (
                                  <details className="cursor-pointer">
                                    <summary className="text-emerald-400 hover:text-emerald-300">
                                      View Scores
                                    </summary>
                                    <div className="mt-2 space-y-1 pl-4">
                                      {performance.quizScores.map((quizScore, idx) => (
                                        quizScore && (
                                          <div key={idx} className="text-xs">
                                            {quizScore.quizTitle}: {quizScore.score}/{quizScore.totalScore} (
                                            {quizScore.percentage}%)
                                          </div>
                                        )
                                      ))}
                                    </div>
                                  </details>
                                ) : (
                                  <span className="text-white/40">No scores yet</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile Card View */}
                    <div className="lg:hidden space-y-3 sm:space-y-4 p-4">
                      {studentPerformance.map((performance) => (
                        <div
                          key={performance.student.id}
                          className="frosted rounded-lg p-4 border border-white/20"
                        >
                          <h3 className="text-base sm:text-lg font-semibold text-white mb-2">
                            {performance.student.name}
                          </h3>
                          <div className="space-y-2 text-xs sm:text-sm">
                            <div className="flex justify-between">
                              <span className="text-white/70">Completed:</span>
                              <span className="text-white font-medium">
                                {performance.completedQuizzes}/{performance.totalQuizzes}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-white/70">Average Score:</span>
                              <span
                                className={`font-semibold ${
                                  performance.averageScore >= 80
                                    ? 'text-emerald-400'
                                    : performance.averageScore >= 60
                                    ? 'text-yellow-400'
                                    : 'text-red-400'
                                }`}
                              >
                                {performance.averageScore}%
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-white/70">Total Score:</span>
                              <span className="text-white font-medium">
                                {performance.totalScore}/{performance.totalPossible}
                              </span>
                            </div>
                            {performance.quizScores.length > 0 && (
                              <details className="mt-2 pt-2 border-t border-white/20">
                                <summary className="text-emerald-400 hover:text-emerald-300 cursor-pointer text-xs sm:text-sm">
                                  View Quiz Scores
                                </summary>
                                <div className="mt-2 space-y-1 pl-2">
                                  {performance.quizScores.map((quizScore, idx) => (
                                    quizScore && (
                                      <div key={idx} className="text-xs text-white/70">
                                        {quizScore.quizTitle}: {quizScore.score}/{quizScore.totalScore} (
                                        {quizScore.percentage}%)
                                      </div>
                                    )
                                  ))}
                                </div>
                              </details>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="frosted rounded-lg sm:rounded-xl p-6 sm:p-8 text-center border border-white/20 shadow-frost">
                    <p className="text-white/80 text-sm sm:text-base">
                      No students assigned to this class yet.
                    </p>
                  </div>
                )}
              </div>
            )}

            {!selectedClass && myClasses.length > 0 && (
              <div className="frosted rounded-lg sm:rounded-xl p-6 sm:p-8 text-center border border-white/20 shadow-frost">
                <p className="text-white/80 text-sm sm:text-base">
                  Please select a class to view student performance and scores.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};

export default ClassPerformance;
