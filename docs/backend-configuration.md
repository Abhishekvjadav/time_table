# Backend Environment Configuration Examples

## Development Environment (.env.local)

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyD...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef1234567890

# GenKit AI Configuration
GENKIT_API_KEY=your-genkit-api-key
GENKIT_MODEL=googleai/gemini-2.5-flash
GENKIT_DEBUG=true

# Database Configuration
DATABASE_URL=your-database-url
DATABASE_USER=db-user
DATABASE_PASSWORD=db-password

# API Configuration
API_TIMEOUT=30000
API_RATE_LIMIT=100

# Logging
LOG_LEVEL=debug
LOG_FORMAT=json

# Node Environment
NODE_ENV=development
```

## Production Environment (.env.production)

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyD...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef1234567890

# GenKit AI Configuration
GENKIT_API_KEY=your-genkit-api-key
GENKIT_MODEL=googleai/gemini-2.5-flash
GENKIT_DEBUG=false

# Database Configuration
DATABASE_URL=production-database-url
DATABASE_USER=prod-db-user
DATABASE_PASSWORD=prod-db-password

# API Configuration
API_TIMEOUT=60000
API_RATE_LIMIT=1000

# Logging
LOG_LEVEL=warn
LOG_FORMAT=json

# Node Environment
NODE_ENV=production
```

## Backend Service Configuration

### Timetable Generation Settings

```typescript
// src/config/timetable-config.ts
export const TIMETABLE_CONFIG = {
  // Default algorithm for timetable generation
  defaultAlgorithm: 'dsatur' as const, // 'greedy' | 'welsh-powell' | 'dsatur'

  // Scheduling constraints
  constraints: {
    maxClassesPerDay: 6,
    maxFacultyHours: 20,
    minBreakDuration: 15, // minutes
    lunchBreakTime: '12:00-13:00',
  },

  // Working hours
  workingHours: {
    startTime: '09:00',
    endTime: '16:00',
    daysPerWeek: 5,
  },

  // Algorithm-specific settings
  algorithms: {
    dsatur: {
      timeout: 5000, // ms
      maxIterations: 1000,
    },
    welshPowell: {
      timeout: 3000,
      maxIterations: 500,
    },
    greedy: {
      timeout: 1000,
      maxIterations: 100,
    },
  },

  // Export settings
  export: {
    formats: ['pdf', 'excel', 'json'],
    pageSize: 'A4',
    orientation: 'landscape',
  },
};
```

### Conflict Detection Settings

```typescript
// src/config/conflict-config.ts
export const CONFLICT_CONFIG = {
  // Detection sensitivity
  sensitivity: 'high' as const, // 'low' | 'medium' | 'high'

  // Conflict types to detect
  enabledConflictTypes: {
    faculty: true,
    classroom: true,
    section: true,
  },

  // Severity thresholds
  severityThresholds: {
    high: 3, // number of affected entries
    medium: 2,
    low: 1,
  },

  // Auto-resolution settings
  autoResolution: {
    enabled: false,
    strategy: 'swap' as const, // 'swap' | 'reschedule' | 'alternate-classroom'
    maxAttempts: 5,
  },
};
```

### Database Connection

```typescript
// src/config/database-config.ts
export const DATABASE_CONFIG = {
  // Firebase Firestore
  firebase: {
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    databaseId: 'default',
  },

  // Collections
  collections: {
    faculty: 'faculty',
    subjects: 'subjects',
    classrooms: 'classrooms',
    sections: 'sections',
    timetables: 'timetables',
    scheduleEntries: 'schedule_entries',
    conflicts: 'conflicts',
    users: 'users',
    auditLogs: 'audit_logs',
  },

  // Caching
  cache: {
    enabled: true,
    ttl: 3600000, // 1 hour in ms
  },

  // Pagination
  pagination: {
    defaultPageSize: 20,
    maxPageSize: 100,
  },
};
```

### AI/GenKit Configuration

```typescript
// src/config/ai-config.ts
export const AI_CONFIG = {
  // Model settings
  model: process.env.GENKIT_MODEL || 'googleai/gemini-2.5-flash',

  // Generation parameters
  generation: {
    temperature: 0.7,
    maxOutputTokens: 2048,
    topP: 0.95,
    topK: 40,
  },

  // Conflict resolution
  conflictResolution: {
    enabled: true,
    model: 'googleai/gemini-2.5-flash',
    prompt: `You are an expert scheduling system. 
             Analyze the following scheduling conflict and suggest resolutions.`,
  },

  // Chatbot configuration
  chatbot: {
    enabled: true,
    temperature: 0.8,
    systemPrompt: `You are an intelligent scheduling assistant.
                   Help users understand and manage their timetables.`,
  },

  // Rate limiting
  rateLimit: {
    enabled: true,
    requestsPerMinute: 60,
    requestsPerHour: 1000,
  },
};
```

## Backend Testing Configuration

```typescript
// src/config/test-config.ts
export const TEST_CONFIG = {
  // Test database
  database: {
    type: 'in-memory',
    reset: true,
  },

  // Mock data
  mockData: {
    facultyCount: 20,
    classroomCount: 15,
    sectionCount: 30,
    subjectCount: 100,
  },

  // Algorithm testing
  algorithms: {
    runAllVariants: true,
    compareResults: true,
  },

  // Performance testing
  performance: {
    enabled: true,
    recordMetrics: true,
  },
};
```

## Deployment Configuration

### Docker Environment

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy source
COPY . .

# Build
RUN npm run build

# Expose port
EXPOSE 3000

# Start server
CMD ["npm", "start"]
```

### Google App Engine Configuration (apphosting.yaml)

```yaml
runtimeType: nodejs

buildConfig:
  runtime: nodejs18

runConfig:
  env:
    - NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
    - NODE_ENV=production
  
  serviceAccountEmail: your-service-account@appspot.gserviceaccount.com
```

## Security Configuration

```typescript
// src/config/security-config.ts
export const SECURITY_CONFIG = {
  // CORS settings
  cors: {
    enabled: true,
    allowedOrigins: [process.env.FRONTEND_URL],
    allowedMethods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  },

  // Rate limiting
  rateLimiting: {
    enabled: true,
    windowMs: 60000, // 1 minute
    maxRequests: 100,
  },

  // Input validation
  validation: {
    enabled: true,
    sanitize: true,
    maxInputSize: 10485760, // 10MB
  },

  // Authentication
  authentication: {
    enabled: true,
    jwtSecret: process.env.JWT_SECRET,
    tokenExpiry: 3600000, // 1 hour
  },

  // Encryption
  encryption: {
    enabled: true,
    algorithm: 'aes-256-gcm',
  },
};
```

---

**Note**: Never commit actual API keys or sensitive information. Use environment variables and `.env.local` files (git-ignored) for development.
