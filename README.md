# School Management System

A comprehensive fullstack web application for managing school operations including school years, semesters, classes, instructors, students, enrollments, and grades.

## 🎯 Features

- **School Year Management** - Organize academic years with start/end dates
- **Semester Organization** - Structure classes by semesters within school years
- **Class Management** - Subjects offered in specific semesters with instructors
- **Student Enrollment** - Track student enrollments in classes
- **Grade Management** - Record and manage student grades with remarks
- **Instructor Dashboard** - View assigned classes and student rosters
- **Real-time Updates** - Live grade updates and enrollment tracking
- **Responsive Design** - Modern, professional UI with Tailwind CSS

## 🛠️ Tech Stack

### Backend
- **NestJS** - Node.js framework for scalable server-side applications
- **PostgreSQL** - Robust relational database
- **Prisma** - Type-safe database ORM
- **JWT** - Secure authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - Modern UI framework with TypeScript
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API communication
- **React Context** - State management

## 📋 Prerequisites

- Node.js (v16 or higher)
- PostgreSQL database
- npm or yarn

## 🚀 Quick Start

### 1. Clone and Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install

# Return to root
cd ..
```

### 2. Database Setup

1. Create a PostgreSQL database
2. Copy the environment template:
   ```bash
   cd backend
   cp env.example .env
   ```
3. Update the `.env` file with your database credentials:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/school_management"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   JWT_EXPIRES_IN="7d"
   PORT=3001
   NODE_ENV=development
   ```

### 3. Database Migration and Seeding

```bash
cd backend

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Seed the database with demo data
npx prisma db seed
```

### 4. Start the Application

```bash
# Start both backend and frontend (from root directory)
npm run dev

# Or start them separately:
# Backend (port 3001)
npm run dev:backend

# Frontend (port 3000)
npm run dev:frontend
```

## 🔐 Demo Account

The application comes with a pre-seeded demo instructor account:

- **Email:** `john.doe@school.edu`
- **Password:** `password123`

## 📊 Demo Data

The seed script creates a comprehensive dataset:

### Academic Structure
- **2 School Years:** 2023-2024, 2024-2025
- **4 Semesters:** 1st and 2nd semesters for each school year

### Personnel
- **2 Instructors:**
  - John Doe (Computer Science)
  - Jane Smith (Mathematics)

### Academic Content
- **4 Subjects:**
  - CS101: Introduction to Computer Science (3 units)
  - MATH101: Calculus 1 (4 units)
  - CS201: Data Structures (3 units)
  - MATH201: Linear Algebra (3 units)

### Classes & Enrollments
- **5 Classes** across different semesters with schedules and rooms
- **3 Students** with various enrollments
- **4 Grade Records** with sample grades and remarks

## 🏗️ Project Structure

```
├── backend/                 # NestJS API
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── school-years/   # School year management
│   │   ├── semesters/      # Semester management
│   │   ├── classes/        # Class management
│   │   ├── enrollments/    # Enrollment and grade management
│   │   └── prisma/         # Database service
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── seed.ts         # Demo data seeding
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── ClassView.tsx
│   │   │   ├── SchoolYearView.tsx
│   │   │   └── DashboardView.tsx
│   │   ├── contexts/       # React contexts
│   │   └── App.tsx         # Main app component
│   └── package.json
└── package.json           # Root package.json
```

## 🗄️ Database Schema

The system uses a normalized database design:

### Core Entities
- **SchoolYear** - Academic years (2023-2024, 2024-2025)
- **Semester** - Academic periods within school years
- **Instructor** - Teaching staff with department assignments
- **Subject** - Course definitions with codes and units
- **Student** - Enrolled students with personal information

### Relationship Entities
- **Class** - Subject offerings in specific semesters with instructors
- **Enrollment** - Student registrations in classes
- **Grade** - Academic performance records

### Key Relationships
- SchoolYear → Semester (one-to-many)
- Semester → Class (one-to-many)
- Subject → Class (one-to-many)
- Instructor → Class (one-to-many)
- Class → Enrollment (one-to-many)
- Student → Enrollment (one-to-many)
- Enrollment → Grade (one-to-many)

## 🔧 API Endpoints

### Authentication
- `POST /auth/login` - Instructor login

### School Years
- `GET /school-years` - Get all school years
- `GET /school-years/active` - Get current active school year

### Semesters
- `GET /semesters` - Get all semesters
- `GET /semesters/active` - Get current active semester
- `GET /semesters/school-year/:schoolYearName` - Get semesters by school year

### Classes
- `GET /classes` - Get all classes with related data
- `GET /classes/:id` - Get specific class with enrollments
- `GET /classes/:id/enrollments` - Get enrollments for a class

### Enrollments & Grades
- `PUT /enrollments/:id/grade` - Update student grade and remarks

## 🎨 UI Features

### Dashboard Overview
- **Statistics Cards** - Total classes, students, subjects, instructors
- **Recent Classes** - Quick access to recently active classes
- **School Year Navigation** - Easy switching between academic years

### Class Management
- **Class Cards** - Visual representation with key information
- **Student Roster** - Enrolled students with grade management
- **Real-time Grade Updates** - Inline editing with auto-save
- **Enrollment Tracking** - Student count and status

### Navigation
- **Sidebar Menu** - Intuitive navigation between views
- **School Year Selection** - Dropdown for academic year switching
- **Semester Filtering** - Filter classes by semester

## 🔒 Security Features

- JWT-based authentication with secure token management
- Password hashing with bcrypt
- Protected API endpoints with role-based access
- Input validation and sanitization
- CORS configuration for secure cross-origin requests

## 🚀 Development

### Backend Development
```bash
cd backend
npm run start:dev  # Development mode with hot reload
```

### Frontend Development
```bash
cd frontend
npm start  # Development server on port 3000
```

### Database Management
```bash
cd backend
npx prisma studio  # Open Prisma Studio for database management
```

## 📝 Environment Variables

### Backend (.env)
```
DATABASE_URL="postgresql://username:password@localhost:5432/school_management"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
PORT=3001
NODE_ENV=development
```

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Verify PostgreSQL is running
   - Check DATABASE_URL in .env file
   - Ensure database exists

2. **Port Already in Use**
   - Backend: Change PORT in .env
   - Frontend: React will automatically suggest alternative port

3. **CORS Errors**
   - Ensure backend is running on port 3001
   - Check CORS configuration in main.ts

4. **JWT Errors**
   - Verify JWT_SECRET is set in .env
   - Check token expiration settings

5. **Prisma Migration Issues**
   - Reset database: `npx prisma migrate reset --force`
   - Regenerate client: `npx prisma generate`

## 📈 Future Enhancements

- [ ] Student photo uploads
- [ ] Grade export to Excel/PDF
- [ ] Attendance tracking
- [ ] Email notifications for grade updates
- [ ] Advanced grade analytics and charts
- [ ] Bulk student import/export
- [ ] Advanced filtering and search
- [ ] Course prerequisites and dependencies
- [ ] Academic calendar management
- [ ] Parent/guardian portal
- [ ] Financial management (tuition, fees)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is for educational purposes. Feel free to use and modify as needed.

---

**Empowering Education Through Technology! 🎓✨** 