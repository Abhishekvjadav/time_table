# TimeWise AI - Setup and Execution Guide

## 🏗️ Project Structure Overview

The project is now split into **two independent folders**:

```
time_tabel/
├── backend/              # Express.js + MongoDB API Server
├── frontend/             # Next.js React Application
└── docs/                 # Documentation
```

## 📋 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **MongoDB** (local or cloud, e.g., MongoDB Atlas)

## 🗄️ Backend Setup (Express.js + MongoDB)

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```

This installs:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `cors` - Cross-Origin Resource Sharing
- `dotenv` - Environment variables
- `typescript` - Type safety
- `ts-node` - TypeScript execution
- `nodemon` - Auto-reload during development

### Step 3: Configure Environment Variables
Create a `.env` file in the `backend` folder:

```bash
cp .env.example .env
```

**Edit `.env` with your configuration:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/timewise
NODE_ENV=development
CORS_ORIGIN=http://localhost:9002
```

**Options for MongoDB:**
- **Local MongoDB**: `mongodb://localhost:27017/timewise`
- **MongoDB Atlas (Cloud)**: `mongodb+srv://username:password@cluster.mongodb.net/timewise`

### Step 4: Start MongoDB
If using local MongoDB:
```bash
# On Windows
mongod

# On macOS
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

### Step 5: Run Backend Development Server
```bash
npm run dev
```

Expected output:
```
╔════════════════════════════════════════╗
║   TimeWise Backend Server Started      ║
╚════════════════════════════════════════╝

📍 Server running at: http://localhost:5000
📝 Health check: GET http://localhost:5000/api/health
🔌 CORS enabled for: http://localhost:9002

Available Routes:
  • /api/resources    - Faculty, Subject, Classroom, Section CRUD
  • /api/timetable    - Timetable management
  • /api/conflicts    - Conflict detection and resolution
```

### Step 6: Test Backend
```bash
# Health check
curl http://localhost:5000/api/health

# Response should be:
# {"success":true,"message":"Server is running"}
```

## 🎨 Frontend Setup (Next.js + React)

### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

OR from root:
```bash
cd src  # If Next.js was initialized in src/
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create `.env.local` file in the frontend root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Note**: The `NEXT_PUBLIC_` prefix makes this variable accessible in the browser.

### Step 4: Run Frontend Development Server
```bash
npm run dev
```

Expected output:
```
▲ Next.js 15.3.3
- Local:        http://localhost:9002
- Environments: .env.local

✓ Ready in 3.3s
```

The frontend will be available at `http://localhost:9002`

## 🔄 Running Both Servers (Complete Setup)

### Terminal 1: Backend Server
```bash
cd backend
npm run dev
```

### Terminal 2: Frontend Server
```bash
cd frontend  # or navigate from root
npm run dev
```

### Terminal 3 (Optional): MongoDB Monitoring
```bash
mongosh  # MongoDB CLI
```

## ✅ Verification Checklist

- [ ] Backend running on `http://localhost:5000`
- [ ] Frontend running on `http://localhost:9002`
- [ ] MongoDB is connected and running
- [ ] Backend API health check passes: `curl http://localhost:5000/api/health`
- [ ] Frontend can load without errors in browser console

## 📡 Testing API Integration

### Create a Faculty (via Backend)
```bash
curl -X POST http://localhost:5000/api/resources/faculty \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr. John Doe",
    "email": "john@university.edu",
    "department": "Computer Science",
    "specialization": "AI & Machine Learning",
    "availableHours": ["09:00", "10:00", "11:00"]
  }'
```

### Get All Faculties
```bash
curl http://localhost:5000/api/resources/faculty
```

### Create a Subject
```bash
curl -X POST http://localhost:5000/api/resources/subject \
  -H "Content-Type: application/json" \
  -d '{
    "code": "CS101",
    "name": "Introduction to Programming",
    "credits": 3,
    "department": "Computer Science",
    "hoursPerWeek": 2
  }'
```

### Create a Classroom
```bash
curl -X POST http://localhost:5000/api/resources/classroom \
  -H "Content-Type: application/json" \
  -d '{
    "roomNumber": "A101",
    "capacity": 60,
    "building": "Engineering Block",
    "facilities": ["Projector", "Whiteboard", "AC"],
    "available": true
  }'
```

### Create a Section
```bash
curl -X POST http://localhost:5000/api/resources/section \
  -H "Content-Type: application/json" \
  -d '{
    "sectionCode": "CS-A",
    "program": "B.Tech Computer Science",
    "semester": 1,
    "totalStudents": 60
  }'
```

### Create a Timetable
```bash
curl -X POST http://localhost:5000/api/timetable \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Spring 2025",
    "semester": 1,
    "academicYear": "2024-2025",
    "status": "draft",
    "scheduleEntries": []
  }'
```

## 🛠️ Build for Production

### Backend Build
```bash
cd backend
npm run build
npm start
```

### Frontend Build
```bash
cd frontend
npm run build
npm start
```

## 📁 File Structure After Setup

```
backend/
├── node_modules/
├── src/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── middleware/
│   ├── config/
│   └── server.ts
├── dist/                 # Created after build
├── package.json
├── tsconfig.json
├── .env
└── .env.example

frontend/
├── node_modules/
├── src/
│   ├── app/
│   ├── components/
│   ├── services/
│   └── services/
│       └── api-client.ts  # NEW: API communication
├── public/
├── package.json
├── tsconfig.json
├── next.config.ts
└── .env.local
```

## 🔌 API Communication Flow

```
Frontend (Next.js Browser)
    ↓
API Client (api-client.ts)
    ↓
HTTP Request to Backend
    ↓
Backend Express Server (Port 5000)
    ↓
Routes → Controllers → Services
    ↓
MongoDB Database
    ↓
Response returned to Frontend
    ↓
Frontend Components Updated
```

## 🐛 Troubleshooting

### Backend won't start
- **Check MongoDB**: Ensure MongoDB is running
- **Check Port**: Ensure port 5000 is not in use
- **Check Environment**: Verify `.env` file is in `backend/` folder

### Frontend can't connect to Backend
- **Check Backend URL**: Verify `NEXT_PUBLIC_API_URL` in `.env.local`
- **Check CORS**: Verify `CORS_ORIGIN` in backend `.env` matches frontend URL
- **Check Backend**: Ensure backend is running and accessible

### MongoDB Connection Failed
- **Local MongoDB**: Run `mongod` command
- **MongoDB Atlas**: Verify connection string and credentials in `.env`
- **Network**: Check firewall settings if using remote MongoDB

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>
```

## 📚 API Documentation

Full API documentation available in `ARCHITECTURE.md`

## ✨ Features Available

✅ **Resource Management**: Faculty, Subject, Classroom, Section CRUD
✅ **Timetable Generation**: Create and manage timetables
✅ **Conflict Detection**: Automatic conflict detection and resolution
✅ **Database Persistence**: All data stored in MongoDB
✅ **Full-Stack Integration**: Frontend ↔ Backend ↔ Database

## 🎯 Next Steps

1. **Populate Sample Data**: Use API endpoints to add faculties, subjects, etc.
2. **Test Dashboard**: Navigate through frontend to view and manage data
3. **Test Timetable**: Generate timetables and check for conflicts
4. **Deploy**: Push to production servers (Heroku, Vercel, AWS, etc.)

---

**Status**: ✅ Ready for development and testing
**Last Updated**: November 22, 2025
