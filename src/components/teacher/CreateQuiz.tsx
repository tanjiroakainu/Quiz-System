import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';
import { Quiz, Question } from '../../types';

const CreateQuiz: React.FC = () => {
  const { user } = useAuth();
  const { addQuiz, classes } = useQuiz();
  const navigate = useNavigate();

  const myClasses = classes.filter(c => c.teacherId === user?.id);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: 30,
    classId: '',
  });

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: '1',
      questionText: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      points: 1,
    },
  ]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: Date.now().toString(),
        questionText: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        points: 1,
      },
    ]);
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const updated = [...questions];
    if (field === 'options') {
      updated[index].options = value;
    } else {
      (updated[index] as any)[field] = value;
    }
    setQuestions(updated);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.classId) {
      alert('Please select a class');
      return;
    }

    if (questions.some(q => !q.questionText || q.options.some(o => !o))) {
      alert('Please fill in all question fields');
      return;
    }

    const selectedClass = myClasses.find(c => c.id === formData.classId);

    const newQuiz: Quiz = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      teacherId: user?.id || '',
      teacherName: user?.name || '',
      classId: formData.classId,
      className: selectedClass?.name || '',
      duration: formData.duration,
      questions: questions,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addQuiz(newQuiz);
    navigate('/teacher/quizzes');
  };

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">Create New Quiz</h1>

        <form onSubmit={handleSubmit} className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost">
          <div className="mb-4 sm:mb-5 lg:mb-6">
            <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
              Quiz Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
              placeholder="Enter quiz title"
              required
            />
          </div>

          <div className="mb-4 sm:mb-5 lg:mb-6">
            <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10"
              rows={3}
              placeholder="Enter quiz description"
              required
            />
          </div>

          <div className="mb-4 sm:mb-5 lg:mb-6">
            <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
              Select Class
            </label>
            {myClasses.length === 0 ? (
              <div className="glass-dark rounded-lg p-3 sm:p-4 border border-white/20">
                <p className="text-white/70 text-xs sm:text-sm">You haven't been assigned to any classes yet. Please contact an administrator.</p>
              </div>
            ) : (
              <select
                value={formData.classId}
                onChange={(e) => setFormData({ ...formData, classId: e.target.value })}
                className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
                required
              >
                <option value="" className="bg-ice-800 text-white">Select a class</option>
                {myClasses.map(classItem => (
                  <option key={classItem.id} value={classItem.id} className="bg-ice-800 text-white">
                    {classItem.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="mb-4 sm:mb-5 lg:mb-6">
            <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
              Duration (minutes)
            </label>
            <input
              type="number"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
              className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
              min="1"
              required
            />
          </div>

          <div className="mb-4 sm:mb-5 lg:mb-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-3 sm:mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-white">Questions</h2>
              <button
                type="button"
                onClick={addQuestion}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-2.5 sm:py-2 px-4 rounded-lg transition-all duration-200 hover:scale-105 text-xs sm:text-sm min-h-[44px] w-full sm:w-auto"
              >
                + Add Question
              </button>
            </div>

            {questions.map((question, qIndex) => (
              <div key={question.id} className="glass-dark border border-white/20 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-3 sm:mb-4">
                <div className="flex justify-between items-center mb-3 sm:mb-4">
                  <h3 className="font-semibold text-white text-sm sm:text-base">Question {qIndex + 1}</h3>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeQuestion(qIndex)}
                      className="text-red-300 hover:text-red-200 text-xs sm:text-sm font-medium transition-colors min-h-[44px] px-2"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="mb-3 sm:mb-4">
                  <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                    Question Text
                  </label>
                  <input
                    type="text"
                    value={question.questionText}
                    onChange={(e) => updateQuestion(qIndex, 'questionText', e.target.value)}
                    className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
                    placeholder="Enter question"
                    required
                  />
                </div>

                <div className="mb-3 sm:mb-4">
                  <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                    Options
                  </label>
                  {question.options.map((option, oIndex) => (
                    <div key={oIndex} className="mb-2 flex items-center gap-2">
                      <input
                        type="radio"
                        name={`correct-${qIndex}`}
                        checked={question.correctAnswer === oIndex}
                        onChange={() => updateQuestion(qIndex, 'correctAnswer', oIndex)}
                        className="w-5 h-5 sm:w-4 sm:h-4 text-emerald-500 flex-shrink-0"
                      />
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => {
                          const newOptions = [...question.options];
                          newOptions[oIndex] = e.target.value;
                          updateQuestion(qIndex, 'options', newOptions);
                        }}
                        className="glass flex-1 py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
                        placeholder={`Option ${oIndex + 1}`}
                        required
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                    Points
                  </label>
                  <input
                    type="number"
                    value={question.points}
                    onChange={(e) => updateQuestion(qIndex, 'points', parseInt(e.target.value))}
                    className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
                    min="1"
                    required
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              type="submit"
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto"
            >
              Create Quiz
            </button>
            <button
              type="button"
              onClick={() => navigate('/teacher/quizzes')}
              className="frosted hover:bg-white/30 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg border border-white/30 transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default CreateQuiz;
