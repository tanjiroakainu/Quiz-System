import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';
import { QuizAttempt } from '../../types';

const TakeQuiz: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { quizzes, addAttempt } = useQuiz();
  const navigate = useNavigate();

  const quiz = quizzes.find(q => q.id === id);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ questionId: string; selectedAnswer: number }[]>([]);
  const [timeLeft, setTimeLeft] = useState(quiz?.duration ? quiz.duration * 60 : 0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!quiz) return;

    setTimeLeft(quiz.duration * 60);
    setAnswers(quiz.questions.map(q => ({ questionId: q.id, selectedAnswer: -1 })));

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quiz]);

  if (!quiz) {
    return (
      <Layout>
        <div className="px-0 sm:px-4 py-4 sm:py-6">
          <p className="text-red-300 frosted rounded-lg p-3 sm:p-4 border border-red-500/30 text-sm sm:text-base">Quiz not found</p>
        </div>
      </Layout>
    );
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = {
      questionId: quiz.questions[currentQuestion].id,
      selectedAnswer: answerIndex,
    };
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    if (isSubmitted) return;

    let score = 0;
    let totalScore = 0;

    quiz.questions.forEach((question, index) => {
      totalScore += question.points;
      if (answers[index]?.selectedAnswer === question.correctAnswer) {
        score += question.points;
      }
    });

    const attempt: QuizAttempt = {
      id: Date.now().toString(),
      quizId: quiz.id,
      studentId: user?.id || '',
      studentName: user?.name || '',
      answers: answers,
      score: score,
      totalScore: totalScore,
      completedAt: new Date().toISOString(),
    };

    addAttempt(attempt);
    setIsSubmitted(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isSubmitted) {
    const score = answers.reduce((sum, ans, idx) => {
      const question = quiz.questions[idx];
      return sum + (ans.selectedAnswer === question.correctAnswer ? question.points : 0);
    }, 0);
    const totalScore = quiz.questions.reduce((sum, q) => sum + q.points, 0);
    const percentage = Math.round((score / totalScore) * 100);

    return (
      <Layout>
        <div className="px-0 sm:px-4 py-4 sm:py-6">
          <div className="frosted rounded-lg sm:rounded-xl p-6 sm:p-8 text-center border border-white/20 shadow-frost">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-white">Quiz Completed! ❄️</h2>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
              {score}/{totalScore}
            </div>
            <div className={`text-xl sm:text-2xl mb-4 sm:mb-6 font-semibold ${
              percentage >= 80 ? 'text-green-300' :
              percentage >= 60 ? 'text-yellow-300' :
              'text-red-300'
            }`}>
              {percentage}%
            </div>
            <button
              onClick={() => navigate('/student/dashboard')}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px]"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-5 lg:mb-6">
            <h1 className="text-xl sm:text-2xl font-bold text-white">{quiz.title}</h1>
            <div className="text-lg sm:text-xl font-semibold text-red-300 bg-red-500/20 px-3 sm:px-4 py-2 rounded-lg border border-red-500/30 w-full sm:w-auto text-center">
              ⏱️ {formatTime(timeLeft)}
            </div>
          </div>

          <div className="mb-4 sm:mb-5 lg:mb-6">
            <div className="text-xs sm:text-sm text-white/80 mb-2">
              Question {currentQuestion + 1} of {quiz.questions.length}
            </div>
            <div className="w-full bg-white/20 rounded-full h-2 sm:h-3">
              <div
                className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-2 sm:h-3 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-4 sm:mb-5 lg:mb-6">
            <h2 className="text-base sm:text-lg lg:text-xl font-semibold mb-3 sm:mb-4 text-white">{question.questionText}</h2>
            <div className="space-y-2 sm:space-y-3">
              {question.options.map((option, index) => (
                <label
                  key={index}
                  className={`block p-3 sm:p-4 border-2 rounded-lg cursor-pointer transition-all min-h-[44px] flex items-center ${
                    answers[currentQuestion]?.selectedAnswer === index
                      ? 'border-emerald-400 bg-emerald-500/20 glass'
                      : 'border-white/30 hover:border-white/50 glass-dark'
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${currentQuestion}`}
                    checked={answers[currentQuestion]?.selectedAnswer === index}
                    onChange={() => handleAnswerSelect(index)}
                    className="mr-3 w-5 h-5 sm:w-4 sm:h-4 text-emerald-500 flex-shrink-0"
                  />
                  <span className="text-white text-sm sm:text-base">{option}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-0">
            <button
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
              className="frosted hover:bg-white/30 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg border border-white/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto"
            >
              Previous
            </button>
            {currentQuestion === quiz.questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto"
              >
                Submit Quiz
              </button>
            ) : (
              <button
                onClick={() => setCurrentQuestion(Math.min(quiz.questions.length - 1, currentQuestion + 1))}
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TakeQuiz;
