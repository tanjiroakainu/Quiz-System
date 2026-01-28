import React, { createContext, useContext, useState } from 'react';
import { Quiz, QuizAttempt, Teacher, Student, Class } from '../types';

interface QuizContextType {
  quizzes: Quiz[];
  attempts: QuizAttempt[];
  teachers: Teacher[];
  students: Student[];
  classes: Class[];
  addQuiz: (quiz: Quiz) => void;
  updateQuiz: (id: string, quiz: Quiz) => void;
  deleteQuiz: (id: string) => void;
  addAttempt: (attempt: QuizAttempt) => void;
  addTeacher: (teacher: Teacher) => void;
  addStudent: (student: Student) => void;
  addClass: (classItem: Class) => void;
  updateClass: (id: string, classItem: Class) => void;
  deleteClass: (id: string) => void;
  assignStudentsToClass: (classId: string, studentIds: string[]) => void;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export const QuizProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([
    { id: '2', name: 'Teacher User', email: 'teacher@gmail.com' }
  ]);
  const [students, setStudents] = useState<Student[]>([
    { id: '3', name: 'Student User', email: 'student@gmail.com' }
  ]);
  const [classes, setClasses] = useState<Class[]>([
    {
      id: '1',
      name: 'Mathematics 101',
      description: 'Introduction to Mathematics',
      teacherId: '2',
      teacherName: 'Teacher User',
      studentIds: ['3'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Science 201',
      description: 'Advanced Science Course',
      teacherId: '2',
      teacherName: 'Teacher User',
      studentIds: ['3'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'English Literature',
      description: 'Classic and Modern Literature',
      teacherId: '2',
      teacherName: 'Teacher User',
      studentIds: ['3'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ]);

  const addQuiz = (quiz: Quiz) => {
    setQuizzes([...quizzes, quiz]);
  };

  const updateQuiz = (id: string, quiz: Quiz) => {
    setQuizzes(quizzes.map(q => q.id === id ? quiz : q));
  };

  const deleteQuiz = (id: string) => {
    setQuizzes(quizzes.filter(q => q.id !== id));
  };

  const addAttempt = (attempt: QuizAttempt) => {
    setAttempts([...attempts, attempt]);
  };

  const addTeacher = (teacher: Teacher) => {
    setTeachers([...teachers, teacher]);
  };

  const addStudent = (student: Student) => {
    setStudents([...students, student]);
  };

  const addClass = (classItem: Class) => {
    setClasses([...classes, classItem]);
  };

  const updateClass = (id: string, classItem: Class) => {
    setClasses(classes.map(c => c.id === id ? classItem : c));
  };

  const deleteClass = (id: string) => {
    setClasses(classes.filter(c => c.id !== id));
    // Also delete quizzes associated with this class
    setQuizzes(quizzes.filter(q => q.classId !== id));
  };

  const assignStudentsToClass = (classId: string, studentIds: string[]) => {
    setClasses(classes.map(c => 
      c.id === classId ? { ...c, studentIds } : c
    ));
  };

  return (
    <QuizContext.Provider value={{
      quizzes,
      attempts,
      teachers,
      students,
      classes,
      addQuiz,
      updateQuiz,
      deleteQuiz,
      addAttempt,
      addTeacher,
      addStudent,
      addClass,
      updateClass,
      deleteClass,
      assignStudentsToClass
    }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};
