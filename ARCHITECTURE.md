# TimeWise AI - Full Stack Timetable Scheduling System

## 📁 Project Structure

The project is now organized into **Frontend** and **Backend** folders for clean separation of concerns.

```
time_tabel/
├── frontend/                      # Next.js Frontend Application
│   ├── src/
│   │   ├── app/                  # Next.js App Router
│   │   ├── components/           # React Components
│   │   ├── hooks/                # Custom React Hooks
│   │   ├── lib/                  # Utilities & Helpers
│   │   └── services/             # API Client Services
│   ├── package.json
│   ├── tsconfig.json
│   └── next.config.ts
│
├── backend/                       # Express.js Backend API
│   ├── src/
│   │   ├── models/               # Mongoose Models (MongoDB Schemas)
│   │   │   ├── Faculty.ts        # Faculty model
│   │   │   ├── Subject.ts        # Subject model
│   │   │   ├── Classroom.ts      # Classroom model
│   │   │   ├── Section.ts        # Section model
│   │   │   ├── Timetable.ts      # Timetable & Schedule Entry models
│   │   │   └── Conflict.ts       # Conflict model
│   │   ├── routes/               # API Route Handlers
│   │   │   ├── resources.ts      # Faculty, Subject, Classroom, Section CRUD
│   │   │   ├── timetable.ts      # Timetable CRUD & Operations
│   │   │   └── conflicts.ts      # Conflict Detection & Resolution
│   │   ├── controllers/          # Request Handlers
│   │   │   ├── ResourceController.ts
│   │   │   ├── TimetableController.ts
│   │   │   └── ConflictController.ts
│   │   ├── services/             # Business Logic
│   │   │   ├── ResourceService.ts
│   │   │   ├── TimetableService.ts
│   │   │   └── ConflictService.ts
│   │   ├── middleware/           # Express Middleware
│   │   │   └── errorHandler.ts   # Error handling
│   │   ├── config/               # Configuration Files
│   │   │   └── database.ts       # MongoDB Connection
│   │   └── server.ts             # Main Server Entry Point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── docs/                          # Documentation Files
└── README.md                      # This file
```

## 🚀 Quick Start

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env and add your MongoDB URI
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

4. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:9002`

3. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## 📡 API Endpoints

### Resources (Faculty, Subject, Classroom, Section)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/resources/faculty` | Create faculty |
| GET | `/api/resources/faculty` | Get all faculties |
| GET | `/api/resources/faculty/:id` | Get faculty by ID |
| PUT | `/api/resources/faculty/:id` | Update faculty |
| DELETE | `/api/resources/faculty/:id` | Delete faculty |
| POST | `/api/resources/subject` | Create subject |
| GET | `/api/resources/subject` | Get all subjects |
| GET | `/api/resources/subject/:id` | Get subject by ID |
| PUT | `/api/resources/subject/:id` | Update subject |
| DELETE | `/api/resources/subject/:id` | Delete subject |
| POST | `/api/resources/classroom` | Create classroom |
| GET | `/api/resources/classroom` | Get all classrooms |
| POST | `/api/resources/section` | Create section |
| GET | `/api/resources/section` | Get all sections |

### Timetable

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/timetable` | Create timetable |
| GET | `/api/timetable` | Get all timetables |
| GET | `/api/timetable/:id` | Get timetable by ID |
| PUT | `/api/timetable/:id` | Update timetable |
| DELETE | `/api/timetable/:id` | Delete timetable |
| PATCH | `/api/timetable/:id/publish` | Publish timetable |
| POST | `/api/timetable/:id/entries` | Add schedule entry |
| DELETE | `/api/timetable/:id/entries/:entryId` | Remove schedule entry |
| POST | `/api/timetable/:id/detect-conflicts` | Detect conflicts in timetable |

### Conflicts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/conflicts` | Get all conflicts |
| GET | `/api/conflicts/timetable/:timetableId` | Get conflicts by timetable |
| GET | `/api/conflicts/:id` | Get conflict by ID |
| PATCH | `/api/conflicts/:id/resolve` | Resolve conflict |
| DELETE | `/api/conflicts/:id` | Delete conflict |

## 🗄️ Database Models

### Faculty
- name (required)
- email (unique, required)
- department
- specialization
- availableHours (array)

### Subject
- code (unique, required)
- name (required)
- credits (required)
- department
- hoursPerWeek

### Classroom
- roomNumber (unique, required)
- capacity (required)
- building
- facilities (array)
- available (boolean)

### Section
- sectionCode (unique, required)
- program
- semester (1-8)
- totalStudents

### Timetable
- name
- semester
- academicYear
- status (draft, published, archived)
- scheduleEntries (array of schedule items)
- generatedAt
- generatedBy

### Schedule Entry
- day (Monday-Saturday)
- startTime
- endTime
- faculty (ObjectId reference)
- subject (ObjectId reference)
- classroom (ObjectId reference)
- section (ObjectId reference)

### Conflict
- timetable (ObjectId reference)
- type (faculty, classroom, section)
- severity (low, medium, high)
- description
- affectedEntities (array)
- resolved (boolean)
- resolution (optional)

## 🔄 Data Flow

```
Frontend (Next.js)
    ↓
HTTP Request (REST API)
    ↓
Backend Express Server
    ↓
Controllers (RequestHandlers)
    ↓
Services (Business Logic)
    ↓
Mongoose Models
    ↓
MongoDB Database
    ↓
[Data Storage & Retrieval]
```

## 🛠️ Technology Stack

### Backend
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Language**: TypeScript
- **Runtime**: Node.js

### Frontend
- **Framework**: Next.js 15
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Form Handling**: React Hook Form + Zod
- **Components**: Radix UI
- **State Management**: React Hooks

## 📋 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/timewise
NODE_ENV=development
CORS_ORIGIN=http://localhost:9002
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🧪 Testing

To verify the integration is working:

1. **Start Backend**
   ```bash
   cd backend && npm run dev
   ```

2. **Start Frontend**
   ```bash
   cd frontend && npm run dev
   ```

3. **Test API Health Check**
   ```bash
   curl http://localhost:5000/api/health
   ```
   Expected response: `{"success":true,"message":"Server is running"}`

4. **Create Sample Data**
   ```bash
   curl -X POST http://localhost:5000/api/resources/faculty \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Dr. John Doe",
       "email": "john@university.edu",
       "department": "Computer Science",
       "specialization": "AI & ML"
     }'
   ```

## 📚 Documentation Files

- `backend/.env.example` - Environment variables template
- `docs/` - Detailed architecture and implementation guides

## ✅ Features Implemented

- ✅ Complete backend API with Express.js
- ✅ MongoDB database models with Mongoose
- ✅ CRUD operations for all resources
- ✅ Timetable generation and management
- ✅ Conflict detection system (Faculty, Classroom, Section)
- ✅ Separation of concerns (Frontend/Backend)
- ✅ TypeScript for type safety
- ✅ Error handling middleware
- ✅ CORS enabled for frontend-backend communication
- ✅ RESTful API design

## 🔄 Next Steps

1. **Database Integration**: Ensure MongoDB is running and connection works
2. **Frontend API Integration**: Update frontend components to call backend endpoints
3. **Authentication**: Implement JWT or session-based authentication
4. **Testing**: Add unit and integration tests
5. **Deployment**: Deploy backend to production server (Heroku, AWS, etc.)
6. **Deployment**: Deploy frontend to Vercel or similar platform

## 📞 Support

For issues or questions about the project structure, refer to the documentation files in the `docs/` directory.

---

**Project Status**: ✅ Backend fully implemented and ready for integration
**Last Updated**: November 22, 2025
