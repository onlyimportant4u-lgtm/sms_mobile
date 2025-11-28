# EduConnect - Parent-Teacher School Management App

## Overview
EduConnect is a comprehensive cross-platform school management application designed for parents, teachers, and administrators. Built with a modern React + Express.js stack, it provides real-time communication, academic tracking, and administrative tools for effective school management.

## Current State
The application is fully functional with mock data fallback when PostgreSQL is not provisioned. All three user roles (Parent, Teacher, Admin) have complete dashboards and features.

## Demo Credentials
- **Parent:** parent@school.com / password123
- **Teacher:** teacher@school.com / password123
- **Admin:** admin@school.com / password123

## Project Architecture

### Tech Stack
- **Frontend:** React 18 + TypeScript + Vite
- **Backend:** Express.js + TypeScript
- **Database:** PostgreSQL with Drizzle ORM (with mock fallback)
- **Authentication:** Session-based with bcrypt password hashing
- **UI Framework:** Tailwind CSS + Radix UI + shadcn/ui
- **State Management:** TanStack Query (React Query)
- **Animations:** Framer Motion

### Directory Structure
```
ParentTeacherApp/
├── client/                 # React frontend
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── pages/          # Page components by role
│       │   ├── parent/     # Parent-specific pages
│       │   ├── teacher/    # Teacher-specific pages
│       │   └── admin/      # Admin-specific pages
│       └── lib/            # Utilities and helpers
├── server/                 # Express backend
│   ├── routes.ts           # API route definitions
│   ├── storage.ts          # Data storage layer (mock + database)
│   └── db.ts               # Database connection
└── shared/                 # Shared code
    └── schema.ts           # Database schema definitions
```

## Key Features

### For Parents
- Dashboard with attendance overview and upcoming events
- Academic performance tracking with grades
- Exam results and report cards
- Real-time messaging with teachers
- Fee payment status and transport tracking
- Notifications and announcements

### For Teachers
- Class management and student overview
- Attendance marking
- Exam creation and grading
- Assignment management
- Messaging with parents
- Notifications

### For Administrators
- School-wide statistics and analytics
- Staff management
- Student enrollment overview
- Announcement creation and management
- Fee collection tracking
- Event calendar management

## Recent Changes
- November 2025: Implemented real-time messaging between parents and teachers
- November 2025: Added comprehensive admin dashboard with analytics
- November 2025: Enhanced exam results and grading system
- November 2025: Updated UI with modern design patterns

## Running the Application
The app runs on port 5000. Start the development server with:
```bash
cd ParentTeacherApp && npm run dev
```

## API Endpoints

### Authentication
- POST /api/auth/login - User login
- POST /api/auth/register - User registration
- POST /api/auth/logout - User logout
- GET /api/auth/me - Get current user
- PATCH /api/auth/profile - Update profile

### Students
- GET /api/students - Get students (parent: own children, others: all)
- GET /api/students/:id - Get student by ID
- GET /api/students/:id/attendance - Get student attendance
- GET /api/students/:id/fees - Get student fees
- GET /api/students/:id/results - Get exam results

### Classes & Exams
- GET /api/classes - Get classes
- GET /api/exams - Get all exams
- POST /api/exams - Create exam
- GET /api/exams/:id/results - Get exam results

### Messaging
- GET /api/messages/contacts - Get contacts based on role
- GET /api/messages/:userId - Get messages with user
- POST /api/messages - Send message

### Admin
- GET /api/admin/stats - Get school statistics
- GET /api/announcements - Get announcements
- POST /api/announcements - Create announcement

## User Preferences
- Dark mode support (stored per user)
- Language preferences (default: English)
- Notification settings

## Notes
- The app uses mock data when PostgreSQL database is not available
- Session-based authentication with secure cookie storage
- All API endpoints require authentication except login/register
