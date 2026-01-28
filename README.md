# Online Quiz System

A comprehensive online quiz management system built with React, TypeScript, and Tailwind CSS. This system supports three distinct user roles: Admin, Teacher, and Student, each with their own dedicated folder structure and functionality.

## Features

### Admin Role
- Dashboard with system statistics
- Manage teachers (add, view)
- Manage students (add, view)
- View all quizzes across the system
- Monitor quiz attempts

### Teacher Role
- Dashboard with personal statistics
- Create and manage quizzes
- Add multiple questions with multiple choice options
- Set quiz duration and points per question
- View quiz attempts and results

### Student Role
- Dashboard with personal progress
- Browse available quizzes
- Take quizzes with timer
- View quiz results and scores
- Track performance history

## Project Structure

```
tsreact/
├── src/
│   ├── components/
│   │   ├── admin/          # Admin-specific components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Teachers.tsx
│   │   │   ├── Students.tsx
│   │   │   └── AllQuizzes.tsx
│   │   ├── teacher/        # Teacher-specific components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── MyQuizzes.tsx
│   │   │   └── CreateQuiz.tsx
│   │   ├── student/        # Student-specific components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── AvailableQuizzes.tsx
│   │   │   ├── TakeQuiz.tsx
│   │   │   └── Results.tsx
│   │   └── shared/         # Shared components
│   │       ├── Layout.tsx
│   │       └── ProtectedRoute.tsx
│   ├── context/            # React Context providers
│   │   ├── AuthContext.tsx
│   │   └── QuizContext.tsx
│   ├── pages/              # Page components
│   │   ├── Login.tsx
│   │   └── Unauthorized.tsx
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/              # Utility functions
│   │   └── userManagement.ts  # User management system
│   ├── App.tsx             # Main app component with routing
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Demo Credentials

### Admin
- Email: `admin@gmail.com`
- Password: `admin123`

### Teacher
- Email: `teacher@gmail.com`
- Password: `teacher123`

### Student
- Email: `student@gmail.com`
- Password: `student123`

## Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Vite** - Build tool

## Key Features

- Role-based access control
- Protected routes for each role
- Responsive design with Tailwind CSS
- Quiz timer functionality
- Real-time score calculation
- User management system with validation
- Clean separation of concerns with folder structure
- Type-safe with TypeScript

## User Management System

The project includes a comprehensive user management system (`src/utils/userManagement.ts`) that provides:

- User creation and validation
- Email and password validation
- Teacher and student management
- User update and deletion operations
- Role-based user storage

## Usage

1. Login with one of the demo credentials
2. Navigate through the dashboard based on your role
3. Teachers can create quizzes with multiple questions
4. Students can take quizzes and view results
5. Admins can manage the entire system

## Development

The project uses:
- Vite for fast development and building
- ESLint for code quality
- TypeScript for type checking
- Tailwind CSS for utility-first styling
