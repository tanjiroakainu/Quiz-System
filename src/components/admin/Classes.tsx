import React, { useState, useMemo } from 'react';
import { useQuiz } from '../../context/QuizContext';
import Layout from '../shared/Layout';
import SimpleChart from '../shared/SimpleChart';
import { Class } from '../../types';

const AdminClasses: React.FC = () => {
  const { classes, teachers, students, quizzes, addClass, updateClass, deleteClass } = useQuiz();
  const [showForm, setShowForm] = useState(false);
  const [editingClass, setEditingClass] = useState<Class | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '', teacherId: '', studentIds: [] as string[] });

  // Chart data for students per class
  const studentsPerClass = useMemo(() => {
    return classes.map(cls => ({
      label: cls.name,
      value: cls.studentIds.length,
      trend: cls.studentIds.length > 0 ? 'up' as const : undefined,
    })).sort((a, b) => b.value - a.value);
  }, [classes]);

  // Chart data for quizzes per class
  const quizzesPerClass = useMemo(() => {
    return classes.map(cls => {
      const classQuizzes = quizzes.filter(q => q.classId === cls.id);
      return {
        label: cls.name,
        value: classQuizzes.length,
        trend: classQuizzes.length > 0 ? 'up' as const : undefined,
      };
    }).sort((a, b) => b.value - a.value);
  }, [classes, quizzes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedTeacher = teachers.find(t => t.id === formData.teacherId);
    
    if (editingClass) {
      const updatedClass: Class = {
        ...editingClass,
        name: formData.name,
        description: formData.description,
        teacherId: formData.teacherId,
        teacherName: selectedTeacher?.name || '',
        studentIds: formData.studentIds,
        updatedAt: new Date().toISOString()
      };
      updateClass(editingClass.id, updatedClass);
    } else {
      const newClass: Class = {
        id: Date.now().toString(),
        name: formData.name,
        description: formData.description,
        teacherId: formData.teacherId,
        teacherName: selectedTeacher?.name || '',
        studentIds: formData.studentIds,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      addClass(newClass);
    }
    
    setFormData({ name: '', description: '', teacherId: '', studentIds: [] });
    setShowForm(false);
    setEditingClass(null);
  };

  const handleEdit = (classItem: Class) => {
    setEditingClass(classItem);
    setFormData({
      name: classItem.name,
      description: classItem.description,
      teacherId: classItem.teacherId,
      studentIds: classItem.studentIds
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this class? All quizzes in this class will also be deleted.')) {
      deleteClass(id);
    }
  };

  const toggleStudent = (studentId: string) => {
    setFormData({
      ...formData,
      studentIds: formData.studentIds.includes(studentId)
        ? formData.studentIds.filter(id => id !== studentId)
        : [...formData.studentIds, studentId]
    });
  };

  return (
    <Layout>
      <div className="px-0 sm:px-4 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white drop-shadow-lg">Classes Management</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingClass(null);
              setFormData({ name: '', description: '', teacherId: '', studentIds: [] });
            }}
            className="frosted hover:bg-white/30 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg border border-white/30 transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto"
          >
            {showForm ? 'Cancel' : '+ Add Class'}
          </button>
        </div>

        {/* Charts Section */}
        {classes.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2 mb-4 sm:mb-6">
            <SimpleChart
              data={studentsPerClass}
              title="Students per Class"
              color="emerald"
            />
            <SimpleChart
              data={quizzesPerClass}
              title="Quizzes per Class"
              color="green"
            />
          </div>
        )}

        {showForm && (
          <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 mb-4 sm:mb-6 border border-white/20 shadow-frost">
            <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-white">
              {editingClass ? 'Edit Class' : 'Add New Class'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3 sm:mb-4">
                <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                  Class Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
                  placeholder="Class name"
                  required
                />
              </div>
              
              <div className="mb-3 sm:mb-4">
                <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white placeholder-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10"
                  rows={3}
                  placeholder="Class description"
                  required
                />
              </div>

              <div className="mb-3 sm:mb-4">
                <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                  Assign Teacher
                </label>
                <select
                  value={formData.teacherId}
                  onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })}
                  className="glass w-full py-2.5 sm:py-2 px-3 text-sm sm:text-base text-white rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 min-h-[44px]"
                  required
                >
                  <option value="" className="bg-ice-800 text-white">Select a teacher</option>
                  {teachers.map(teacher => (
                    <option key={teacher.id} value={teacher.id} className="bg-ice-800 text-white">
                      {teacher.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3 sm:mb-4">
                <label className="block text-white/90 text-xs sm:text-sm font-bold mb-2">
                  Assign Students
                </label>
                <div className="glass max-h-40 sm:max-h-48 overflow-y-auto rounded-lg border border-white/30 p-3 bg-white/10">
                  {students.length === 0 ? (
                    <p className="text-white/60 text-xs sm:text-sm">No students available</p>
                  ) : (
                    students.map(student => (
                      <label key={student.id} className="flex items-center mb-2 cursor-pointer min-h-[44px]">
                        <input
                          type="checkbox"
                          checked={formData.studentIds.includes(student.id)}
                          onChange={() => toggleStudent(student.id)}
                          className="mr-2 w-5 h-5 sm:w-4 sm:h-4 text-emerald-500 flex-shrink-0"
                        />
                        <span className="text-white text-xs sm:text-sm">{student.name} <span className="text-white/60 hidden sm:inline">({student.email})</span></span>
                      </label>
                    ))
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg transition-all duration-200 hover:scale-105 text-sm sm:text-base min-h-[44px] w-full sm:w-auto"
              >
                {editingClass ? 'Update Class' : 'Create Class'}
              </button>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {classes.length === 0 ? (
            <div className="col-span-full frosted rounded-lg sm:rounded-xl p-6 sm:p-8 text-center border border-white/20 shadow-frost">
              <p className="text-white/80 text-sm sm:text-base">No classes created yet.</p>
            </div>
          ) : (
            classes.map((classItem) => {
              const assignedStudents = students.filter(s => classItem.studentIds.includes(s.id));
              return (
                <div key={classItem.id} className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost hover:scale-105 transition-transform duration-200">
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">{classItem.name}</h3>
                  <p className="text-white/70 mb-3 sm:mb-4 text-xs sm:text-sm">{classItem.description}</p>
                  <div className="text-xs sm:text-sm text-white/60 mb-3 sm:mb-4 space-y-1">
                    <div>Teacher: {classItem.teacherName}</div>
                    <div>Students: {assignedStudents.length}</div>
                    <div className="hidden sm:block">Created: {new Date(classItem.createdAt).toLocaleDateString()}</div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={() => handleEdit(classItem)}
                      className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-2.5 sm:py-2 px-4 rounded-lg text-xs sm:text-sm transition-all duration-200 hover:scale-105 min-h-[44px]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(classItem.id)}
                      className="flex-1 bg-gradient-to-r from-red-500/80 to-red-600/80 hover:from-red-600 hover:to-red-700 text-white font-semibold py-2.5 sm:py-2 px-4 rounded-lg text-xs sm:text-sm transition-all duration-200 hover:scale-105 min-h-[44px]"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AdminClasses;
