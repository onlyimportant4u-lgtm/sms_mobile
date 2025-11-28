# Cross-Platform Parent-Teacher School Management App (Android/iOS)

A comprehensive, modern cross-platform school management application built with React Native (Expo) for Android and iOS. This app facilitates seamless communication and collaboration between parents, teachers, and administrators with real-life functionalities and a user-friendly design.

## 📱 Main Features

### 🔐 Authentication & Security
- **Multiple Login Methods**: Email/Password, OTP (via email/SMS), Google OAuth Sign-In
- **Role-Based Access Control**: Secure access for Parents, Teachers, and Admins
- **JWT Authentication**: Token-based secure authentication
- **Encrypted Communication**: HTTPS for all API communications
- **Environment Variables**: Secure configuration via `.env` files

### 👨‍👩‍👧‍👦 Role-Specific Dashboards

#### For Parents
- **Child's Dashboard**: View attendance, grades, assignments, and fee status
- **Transport Tracking**: Real-time GPS bus tracking with live location (Google Maps API)
- **Academic Performance**: Track grades, exam results, and academic progress
- **Fee Management**: View fee dues, payment history, and pending payments
- **Communication**: Real-time chat with teachers and group announcements
- **Notifications**: Alerts for absenteeism, low attendance, pickup/drop delays

#### For Teachers
- **Class Management**: View class schedule and student roster
- **Attendance Marking**: Mark attendance directly from timetable with drag-and-drop
- **Homework Management**: Upload homework, share resources, track submissions
- **Exam Management**: Create exams, enter marks (subject-wise, theory/practical)
- **Lesson Planning**: Create lesson plans, track syllabus completion (%)
- **Communication**: Chat with parents, send class announcements
- **Grading**: Automated grading system (A1–E scale)

#### For Administrators
- **School Overview**: Statistics on staff, students, exams, and fee collection
- **Staff Management**: Manage teacher and staff information
- **Student Enrollment**: Track student enrollment and records
- **Announcement Management**: Create and manage school-wide announcements
- **Fee Collection**: Track fee collection, pending dues, and payment history
- **Event Calendar**: Manage school activities and events
- **Analytics**: Performance analytics, grade distribution, and trends

### 💬 Communication & Notifications
- **Real-Time Chat**: WebSocket/Socket.IO for instant messaging between parents and teachers
- **Group Chats**: Class-wide announcements and group discussions
- **Event Calendar**: Synced with school activities and events
- **Push Notifications**: Real-time alerts for messages, assignments, attendance, and events
- **Notification Preferences**: Customizable notification settings per user

### 📚 Academic Management
- **Interactive Timetable**: Drag-and-drop scheduling for classes and subjects
- **Lesson Plans**: Create and track lesson plans with syllabus completion percentage
- **Resource Sharing**: Upload and share homework, assignments, and study materials
- **Submission Tracking**: Track assignment submissions and deadlines
- **Exam Setup**: Create different exam types (Quarterly, Half-Yearly, Annual)
- **Marks Entry**: Subject-wise marks entry (theory/practical components)
- **Automated Grading**: Automatic grade calculation (A1–E scale)
- **Rank Calculation**: Automated student ranking based on performance

### 📊 Attendance & Tracking
- **Teacher Attendance Marking**: Mark attendance directly from timetable interface
- **Daily/Weekly Reports**: Parents can view detailed attendance reports
- **Attendance Analytics**: Visual charts showing attendance trends
- **Absenteeism Alerts**: Automatic notifications for low attendance or absences
- **Attendance History**: Complete attendance records with date-wise tracking

### 📝 Examination & Results
- **Exam Type Management**: Create and manage different exam types
- **Marks Entry System**: Comprehensive marks entry with theory/practical separation
- **Automated Grading**: Grade calculation based on marks (A1–E scale)
- **Rank Calculation**: Automatic student ranking within class/school
- **Report Card Generation**: PDF report cards with school branding
- **Performance Analytics**: 
  - Grade distribution charts
  - Performance trends over time
  - Subject-wise performance analysis
  - Comparative analytics

### 💰 Fee & Finance
- **Fee Dashboard**: Parents view fee dues, payment history, and upcoming payments
- **Payment Tracking**: Admins track fee collection and pending dues
- **Payment History**: Complete transaction history with receipts
- **Fee Reminders**: Automated notifications for pending fees
- **Payment Status**: Real-time payment status updates

### 🚌 Transport & Safety
- **GPS Bus Tracking**: Live location tracking using Google Maps API
- **Route Information**: View bus routes and stops
- **Pickup/Drop Notifications**: Real-time alerts for delays or schedule changes
- **Safety Features**: Emergency contacts and safety protocols
- **Transport History**: Track daily transport usage

### ⚙️ Settings & Personalization
- **Profile Management**: Update profiles for parents, students, and teachers
- **Multi-Language Support**: Language preferences with multi-lingual support
- **Theme Toggle**: Dark mode/light mode with persistent preferences
- **Notification Preferences**: Customize notification types and frequency
- **Account Settings**: Manage account security and preferences

### 🎨 UI/UX Design
- **Material Design 3**: Optimized styling for Android devices
- **Human Interface Guidelines**: iOS-compliant design patterns
- **Bottom Navigation**: Easy-access tabs (Home, Academics, Communication, Profile)
- **Responsive Layouts**: Optimized for phones and tablets
- **Accessibility**: Proper labels, ARIA attributes, and screen reader support
- **Offline Mode**: Cached timetables, assignments, and grades for offline access

## 🛠️ Tech Stack

### Frontend
- **React Native (Expo)**: Cross-platform mobile framework
- **TypeScript**: Type-safe development
- **Vite**: Fast bundling and development
- **State Management**: Redux Toolkit or React Query (TanStack Query)
- **Navigation**: React Navigation
- **UI Components**: Material Design 3 (Android) / Human Interface Guidelines (iOS)
- **Maps**: React Native Maps with Google Maps API integration
- **Charts**: Recharts or Victory Native for analytics

### Backend
- **Node.js + Express**: RESTful API server
- **TypeScript**: Type-safe server code
- **MongoDB**: NoSQL database
- **Mongoose ORM**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **Socket.IO**: Real-time WebSocket communication
- **Google OAuth**: Google Sign-In integration
- **OTP Service**: Email/SMS OTP verification
- **PDF Generation**: Report card and document generation

### Infrastructure
- **Microservices Architecture**: Modular services for:
  - Academics Service
  - Exams Service
  - Attendance Service
  - Communication Service
  - Fee Management Service
- **RESTful APIs**: Express + TypeScript endpoints
- **Environment Variables**: `.env` configuration management
- **HTTPS**: Encrypted API communication

## 📋 Database Schema (MongoDB)

### Core Collections
- **Users**: Parent, Teacher, Admin accounts with roles
- **Students**: Student information linked to parents
- **Staff**: Teacher and staff management
- **Classes**: Class information and schedules
- **Subjects**: Subject/course management
- **Timetable**: Class schedules with drag-and-drop support
- **Lesson Plans**: Lesson planning with syllabus tracking
- **Assignments**: Homework and resource sharing
- **Attendance**: Daily attendance records
- **Exams**: Exam types and configurations
- **Results**: Exam marks and grades
- **Report Cards**: Generated PDF report cards
- **Messages**: Real-time chat messages
- **Notifications**: Push and in-app notifications
- **Fees**: Fee structure and payment tracking
- **Transport**: Bus routes and GPS tracking
- **Events**: School calendar and events
- **Announcements**: School-wide announcements

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v20 or higher)
- **npm** or **yarn**
- **MongoDB** (v6 or higher) or MongoDB Atlas
- **Expo CLI**: `npm install -g expo-cli`
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)
- **Google Maps API Key** (for transport tracking)

### Installation

1. **Clone the Repository**
```bash
git clone <repository-url>
cd ParentTeacherApp
```

2. **Install Dependencies**
```bash
npm install
```

3. **Set Up Environment Variables**

Create a `.env` file in the root directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/school_db
# Or MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school_db

# JWT
JWT_SECRET=your-jwt-secret-key-change-in-production
JWT_EXPIRES_IN=7d

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# OTP Service (Email/SMS)
OTP_SECRET=your-otp-secret
EMAIL_SERVICE_API_KEY=your-email-service-key
SMS_SERVICE_API_KEY=your-sms-service-key

# Google Maps API
GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# Frontend URL
FRONTEND_URL=http://localhost:19006
```

4. **Set Up MongoDB**

```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas cloud service
```

5. **Run the Development Server**

```bash
# Start backend server
npm run dev:server

# Start Expo development server (in another terminal)
npm run dev:mobile
# or
expo start
```

6. **Run on Device/Emulator**

- **Android**: Press `a` in Expo CLI or scan QR code with Expo Go app
- **iOS**: Press `i` in Expo CLI or scan QR code with Expo Go app

## 📁 Project Structure

```
ParentTeacherApp/
├── mobile/                    # React Native (Expo) app
│   ├── src/
│   │   ├── screens/          # Screen components
│   │   │   ├── parent/       # Parent screens
│   │   │   ├── teacher/      # Teacher screens
│   │   │   └── admin/        # Admin screens
│   │   ├── components/       # Reusable components
│   │   ├── navigation/       # Navigation setup
│   │   ├── store/           # Redux store (if using Redux)
│   │   ├── services/        # API services
│   │   ├── hooks/           # Custom hooks
│   │   └── utils/           # Utilities
│   ├── app.json             # Expo configuration
│   └── package.json
├── server/                   # Express backend
│   ├── services/            # Microservices
│   │   ├── academics/       # Academics service
│   │   ├── exams/          # Exams service
│   │   ├── attendance/     # Attendance service
│   │   ├── communication/  # Communication service
│   │   └── fees/           # Fee management service
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Express middleware
│   ├── controllers/        # Route controllers
│   └── utils/              # Server utilities
├── shared/                  # Shared code
│   └── types/             # TypeScript types
└── .env                    # Environment variables
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - Email/Password login
- `POST /api/auth/otp/send` - Send OTP
- `POST /api/auth/otp/verify` - Verify OTP
- `POST /api/auth/google` - Google OAuth login
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Academics
- `GET /api/academics/timetable` - Get timetable
- `POST /api/academics/timetable` - Create/update timetable (drag-and-drop)
- `GET /api/academics/lesson-plans` - Get lesson plans
- `POST /api/academics/lesson-plans` - Create lesson plan
- `GET /api/academics/syllabus` - Get syllabus with completion %
- `GET /api/academics/assignments` - Get assignments
- `POST /api/academics/assignments` - Create assignment
- `POST /api/academics/assignments/:id/submit` - Submit assignment

### Attendance
- `GET /api/attendance` - Get attendance records
- `POST /api/attendance/mark` - Mark attendance
- `GET /api/attendance/reports` - Get attendance reports
- `GET /api/attendance/analytics` - Get attendance analytics

### Exams
- `GET /api/exams` - Get exams
- `POST /api/exams` - Create exam
- `POST /api/exams/:id/marks` - Enter marks
- `GET /api/exams/:id/results` - Get exam results
- `GET /api/exams/:id/analytics` - Get performance analytics

### Results
- `GET /api/results` - Get student results
- `GET /api/results/:id/report-card` - Generate/download report card (PDF)
- `GET /api/results/analytics` - Get performance analytics

### Communication
- `GET /api/messages` - Get messages
- `POST /api/messages` - Send message
- `GET /api/messages/contacts` - Get contacts
- `GET /api/announcements` - Get announcements
- `POST /api/announcements` - Create announcement (admin)

### Fees
- `GET /api/fees` - Get fee information
- `GET /api/fees/history` - Get payment history
- `POST /api/fees/pay` - Process payment
- `GET /api/fees/pending` - Get pending fees (admin)

### Transport
- `GET /api/transport/routes` - Get bus routes
- `GET /api/transport/live` - Get live GPS location
- `GET /api/transport/history` - Get transport history

## 🏗️ Building for Production

### Android
```bash
expo build:android
# or
eas build --platform android
```

### iOS
```bash
expo build:ios
# or
eas build --platform ios
```

## 🧪 Development Scripts

- `npm run dev:server` - Start backend development server
- `npm run dev:mobile` - Start Expo development server
- `npm run build:android` - Build Android APK
- `npm run build:ios` - Build iOS app
- `npm run lint` - Run linter
- `npm run test` - Run tests

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for password encryption
- **HTTPS**: Encrypted API communication
- **Input Validation**: Zod schema validation
- **Rate Limiting**: API rate limiting
- **CORS**: Configured CORS policies
- **Environment Variables**: Secure secret management

## 📱 Platform-Specific Features

### Android
- Material Design 3 components
- Android-specific navigation patterns
- Google Play Store integration
- Android push notifications

### iOS
- Human Interface Guidelines compliance
- iOS-specific navigation patterns
- App Store integration
- iOS push notifications

## 🌐 Multi-Language Support

The app supports multiple languages with:
- Language preference settings
- Dynamic language switching
- Localized content for all screens
- RTL (Right-to-Left) language support

## 🌙 Dark Mode

- System theme detection
- Manual theme toggle
- Persistent theme preference
- Smooth theme transitions

## 📊 Offline Mode

- Cached timetables
- Offline assignment viewing
- Cached grades and results
- Sync when connection restored

## 🚧 Future Enhancements

- [ ] Video conferencing integration
- [ ] AI-powered performance insights
- [ ] Advanced analytics dashboard
- [ ] Parent-teacher meeting scheduler
- [ ] Library management system
- [ ] Hostel management (for boarding schools)
- [ ] Inventory management
- [ ] Biometric attendance

## 📝 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues, questions, or contributions, please open an issue on the repository.

---

**Built with ❤️ for better parent-teacher communication and school management**
