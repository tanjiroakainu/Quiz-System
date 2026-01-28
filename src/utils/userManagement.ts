import { User, UserRole, Teacher, Student } from '../types';

/**
 * User Management System
 * Handles user creation, validation, and management operations
 */

export interface UserCredentials {
  email: string;
  password: string;
  name: string;
  role: UserRole;
}

export interface UserManagement {
  // User operations
  createUser: (credentials: UserCredentials) => User | null;
  validateUser: (email: string, password: string, role: UserRole) => User | null;
  getUserByEmail: (email: string) => User | null;
  updateUser: (email: string, updates: Partial<User>) => User | null;
  deleteUser: (email: string) => boolean;
  
  // Teacher operations
  createTeacher: (name: string, email: string) => Teacher;
  getTeacherByEmail: (email: string) => Teacher | null;
  getAllTeachers: () => Teacher[];
  
  // Student operations
  createStudent: (name: string, email: string) => Student;
  getStudentByEmail: (email: string) => Student | null;
  getAllStudents: () => Student[];
  
  // Validation utilities
  validateEmail: (email: string) => boolean;
  validatePassword: (password: string) => boolean;
}

// In-memory storage (in production, this would be a database)
let users: Map<string, User & { password: string }> = new Map();
let teachers: Map<string, Teacher> = new Map();
let students: Map<string, Student> = new Map();

// Initialize default users
const initializeDefaultUsers = () => {
  users.set('admin@gmail.com', {
    id: '1',
    name: 'Admin User',
    email: 'admin@gmail.com',
    role: 'admin',
    password: 'admin123'
  });
  
  users.set('teacher@gmail.com', {
    id: '2',
    name: 'Teacher User',
    email: 'teacher@gmail.com',
    role: 'teacher',
    password: 'teacher123'
  });
  
  users.set('student@gmail.com', {
    id: '3',
    name: 'Student User',
    email: 'student@gmail.com',
    role: 'student',
    password: 'student123'
  });
  
  teachers.set('teacher@gmail.com', {
    id: '2',
    name: 'Teacher User',
    email: 'teacher@gmail.com'
  });
  
  students.set('student@gmail.com', {
    id: '3',
    name: 'Student User',
    email: 'student@gmail.com'
  });
};

// Initialize on module load
initializeDefaultUsers();

export const userManagement: UserManagement = {
  /**
   * Create a new user
   */
  createUser: (credentials: UserCredentials): User | null => {
    if (!userManagement.validateEmail(credentials.email)) {
      return null;
    }
    
    if (!userManagement.validatePassword(credentials.password)) {
      return null;
    }
    
    if (users.has(credentials.email)) {
      return null; // User already exists
    }
    
    const newUser: User & { password: string } = {
      id: Date.now().toString(),
      name: credentials.name,
      email: credentials.email,
      role: credentials.role,
      password: credentials.password
    };
    
    users.set(credentials.email, newUser);
    
    // Also add to role-specific storage
    if (credentials.role === 'teacher') {
      teachers.set(credentials.email, {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      });
    } else if (credentials.role === 'student') {
      students.set(credentials.email, {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      });
    }
    
    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  },

  /**
   * Validate user credentials
   */
  validateUser: (email: string, password: string, role: UserRole): User | null => {
    const userData = users.get(email);
    
    if (!userData) {
      return null;
    }
    
    if (userData.password !== password) {
      return null;
    }
    
    if (userData.role !== role) {
      return null;
    }
    
    const { password: _, ...userWithoutPassword } = userData;
    return userWithoutPassword;
  },

  /**
   * Get user by email
   */
  getUserByEmail: (email: string): User | null => {
    const userData = users.get(email);
    if (!userData) {
      return null;
    }
    const { password: _, ...userWithoutPassword } = userData;
    return userWithoutPassword;
  },

  /**
   * Update user information
   */
  updateUser: (email: string, updates: Partial<User>): User | null => {
    const userData = users.get(email);
    if (!userData) {
      return null;
    }
    
    const updatedUser = { ...userData, ...updates };
    users.set(email, updatedUser);
    
    // Update role-specific storage if needed
    if (updatedUser.role === 'teacher') {
      teachers.set(email, {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email
      });
    } else if (updatedUser.role === 'student') {
      students.set(email, {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email
      });
    }
    
    const { password: _, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
  },

  /**
   * Delete a user
   */
  deleteUser: (email: string): boolean => {
    const userData = users.get(email);
    if (!userData) {
      return false;
    }
    
    users.delete(email);
    
    // Remove from role-specific storage
    if (userData.role === 'teacher') {
      teachers.delete(email);
    } else if (userData.role === 'student') {
      students.delete(email);
    }
    
    return true;
  },

  /**
   * Create a new teacher
   */
  createTeacher: (name: string, email: string): Teacher => {
    const teacher: Teacher = {
      id: Date.now().toString(),
      name,
      email
    };
    
    teachers.set(email, teacher);
    return teacher;
  },

  /**
   * Get teacher by email
   */
  getTeacherByEmail: (email: string): Teacher | null => {
    return teachers.get(email) || null;
  },

  /**
   * Get all teachers
   */
  getAllTeachers: (): Teacher[] => {
    return Array.from(teachers.values());
  },

  /**
   * Create a new student
   */
  createStudent: (name: string, email: string): Student => {
    const student: Student = {
      id: Date.now().toString(),
      name,
      email
    };
    
    students.set(email, student);
    return student;
  },

  /**
   * Get student by email
   */
  getStudentByEmail: (email: string): Student | null => {
    return students.get(email) || null;
  },

  /**
   * Get all students
   */
  getAllStudents: (): Student[] => {
    return Array.from(students.values());
  },

  /**
   * Validate email format
   */
  validateEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate password (minimum 6 characters)
   */
  validatePassword: (password: string): boolean => {
    return password.length >= 6;
  }
};

/**
 * Export helper functions for easy access
 */
export const {
  createUser,
  validateUser,
  getUserByEmail,
  updateUser,
  deleteUser,
  createTeacher,
  getTeacherByEmail,
  getAllTeachers,
  createStudent,
  getStudentByEmail,
  getAllStudents,
  validateEmail,
  validatePassword
} = userManagement;
