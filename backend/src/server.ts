import express, { Express } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/database';
import { errorHandler } from './middleware/errorHandler';
import resourceRoutes from './routes/resources';
import timetableRoutes from './routes/timetable';
import conflictRoutes from './routes/conflicts';

// Load environment variables
dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:9002';

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: CORS_ORIGIN,
    credentials: true,
  })
);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is running' });
});

// API Routes
app.use('/api/resources', resourceRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/conflicts', conflictRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Error handling middleware
app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    app.listen(PORT, () => {
      console.log('\n╔════════════════════════════════════════╗');
      console.log('║   TimeWise Backend Server Started      ║');
      console.log('╚════════════════════════════════════════╝\n');
      console.log(`📍 Server running at: http://localhost:${PORT}`);
      console.log(`📝 Health check: GET http://localhost:${PORT}/api/health`);
      console.log(`🔌 CORS enabled for: ${CORS_ORIGIN}\n`);
      console.log('Available Routes:');
      console.log('  • /api/resources    - Faculty, Subject, Classroom, Section CRUD');
      console.log('  • /api/timetable    - Timetable management');
      console.log('  • /api/conflicts    - Conflict detection and resolution\n');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
