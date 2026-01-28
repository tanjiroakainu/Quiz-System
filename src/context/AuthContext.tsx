import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  createTeacher: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check localStorage for saved user
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Get all users from localStorage
  const getStoredUsers = (): Record<string, { user: User; password: string }> => {
    const stored = localStorage.getItem('users');
    if (stored) {
      return JSON.parse(stored);
    }
    // Default users
    const defaultUsers: Record<string, { user: User; password: string }> = {
      'admin@gmail.com': {
        user: { id: '1', name: 'Admin User', email: 'admin@gmail.com', role: 'admin' },
        password: 'admin123'
      },
      'teacher@gmail.com': {
        user: { id: '2', name: 'Teacher User', email: 'teacher@gmail.com', role: 'teacher' },
        password: 'teacher123'
      },
      'student@gmail.com': {
        user: { id: '3', name: 'Student User', email: 'student@gmail.com', role: 'student' },
        password: 'student123'
      }
    };
    localStorage.setItem('users', JSON.stringify(defaultUsers));
    return defaultUsers;
  };

  const login = (email: string, password: string): boolean => {
    const users = getStoredUsers();
    const userData = users[email];
    
    if (userData && userData.password === password) {
      setUser(userData.user);
      localStorage.setItem('user', JSON.stringify(userData.user));
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string): boolean => {
    const users = getStoredUsers();
    
    // Check if user already exists
    if (users[email]) {
      return false;
    }

    // Create new student user
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role: 'student'
    };

    // Save to users storage
    users[email] = {
      user: newUser,
      password: password
    };
    localStorage.setItem('users', JSON.stringify(users));

    // Auto login after registration
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return true;
  };

  const createTeacher = (name: string, email: string, password: string): boolean => {
    const users = getStoredUsers();
    
    // Check if user already exists
    if (users[email]) {
      return false;
    }

    // Create new teacher user
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role: 'teacher'
    };

    // Save to users storage
    users[email] = {
      user: newUser,
      password: password
    };
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, createTeacher, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
