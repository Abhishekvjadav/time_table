# Backend Architecture - TimeWise AI

This document provides comprehensive documentation for the TimeWise AI backend system, including architecture, services, algorithms, and integration points.

## 📐 Architecture Overview

The backend follows a layered architecture pattern:

```
┌─────────────────────────────────────┐
│   API Routes Layer                  │
│   (Next.js API Routes)              │
└──────────┬──────────────────────────┘
           │
┌──────────▼──────────────────────────┐
│   Service Layer                     │
│   (Business Logic)                  │
└──────────┬──────────────────────────┘
           │
┌──────────▼──────────────────────────┐
│   Algorithm Layer                   │
│   (Graph Coloring, Conflict Det.)   │
└──────────┬──────────────────────────┘
           │
┌──────────▼──────────────────────────┐
│   Database / External Services      │
│   (Firebase, Google GenKit)         │
└─────────────────────────────────────┘
```

## 🗂️ Directory Structure

```
src/
├── api/
│   └── routes/
│       ├── timetable.ts          # Timetable CRUD operations
│       ├── conflicts.ts          # Conflict detection & resolution
│       └── resources.ts          # Faculty, subject, classroom, section management
├── services/
│   ├── algorithms/
│   │   ├── edge-coloring.ts      # Graph coloring algorithms
│   │   ├── conflict-detector.ts  # Conflict detection logic
│   │   └── graph-construction.ts # Graph building from data
│   ├── timetable-generation.ts  # Orchestrates timetable generation
│   └── index.ts                  # Service exports
├── db/
│   └── models.ts                 # TypeScript interfaces for database models
└── utils/
    └── backend-helpers.ts        # Utility functions
```

## 🔌 API Routes

### Timetable Routes (`src/api/routes/timetable.ts`)

**Generate Timetable**
```typescript
POST /api/timetable/generate
{
  facultyIds: string[];
  subjectIds: string[];
  classroomIds: string[];
  sectionIds: string[];
  timeSlots: string[];
  constraints?: {
    maxClassesPerDay: number;
    maxFacultyHours: number;
    breakDuration: number;
  }
}
```

**Retrieve Timetable**
```typescript
GET /api/timetable/:id
```

**Update Timetable**
```typescript
PUT /api/timetable/:id
{
  timetableId: string;
  changes: Record<string, any>;
}
```

**Export Timetable**
```typescript
GET /api/timetable/:id/export?format=pdf|excel
```

**Get All Timetables**
```typescript
GET /api/timetable
```

**Delete Timetable**
```typescript
DELETE /api/timetable/:id
```

### Conflict Routes (`src/api/routes/conflicts.ts`)

**Detect Conflicts**
```typescript
POST /api/conflicts/detect
{
  timetableId: string;
}
```

**Get Conflicts**
```typescript
GET /api/conflicts/:timetableId
```

**Propose Resolution**
```typescript
POST /api/conflicts/:id/resolve
```

**Apply Resolution**
```typescript
POST /api/conflicts/:id/apply
{
  conflictId: string;
  resolutionStrategy: 'swap' | 'reschedule' | 'alternate-classroom';
  proposedChanges: Record<string, any>;
}
```

**Get Resolution History**
```typescript
GET /api/conflicts/:id/history
```

**Batch Resolve Conflicts**
```typescript
POST /api/conflicts/batch
{
  timetableId: string;
}
```

### Resource Routes (`src/api/routes/resources.ts`)

**Faculty Management**
```typescript
POST /api/faculty                  # Create
GET /api/faculty                   # Get all
GET /api/faculty/:id               # Get one
PUT /api/faculty/:id               # Update
DELETE /api/faculty/:id            # Delete
```

**Subject Management**
```typescript
POST /api/subject
GET /api/subject
```

**Classroom Management**
```typescript
POST /api/classroom
GET /api/classroom
```

**Section Management**
```typescript
POST /api/section
GET /api/section
```

## 🧮 Algorithm Services

### Edge Coloring Algorithms (`src/services/algorithms/edge-coloring.ts`)

The edge coloring service provides multiple graph coloring algorithms to solve the scheduling problem.

#### 1. **Greedy Edge Coloring**
- **Time Complexity**: O(V + E)
- **Space Complexity**: O(V + E)
- **Best For**: Fast scheduling with reasonable results
- **Pros**: Very fast, low memory overhead
- **Cons**: May not produce optimal coloring

```typescript
const result = EdgeColoringService.greedyEdgeColoring(graph);
```

#### 2. **Welsh-Powell Algorithm**
- **Time Complexity**: O(V² + E)
- **Space Complexity**: O(V)
- **Best For**: Better results than greedy
- **Pros**: Good balance between speed and quality
- **Cons**: Slower than greedy for large graphs

```typescript
const result = EdgeColoringService.welshPowellColoring(graph);
```

#### 3. **DSATUR (Degree of Saturation)**
- **Time Complexity**: O(V²)
- **Space Complexity**: O(V)
- **Best For**: Near-optimal coloring, most use cases
- **Pros**: Produces high-quality schedules
- **Cons**: Slower than Welsh-Powell

```typescript
const result = EdgeColoringService.dsaturColoring(graph);
```

**Usage Example:**
```typescript
import { EdgeColoringService } from '@/services/algorithms/edge-coloring';

const graph = buildGraph(faculty, classrooms, sections);
const coloring = EdgeColoringService.dsaturColoring(graph);

console.log(`Chromatic Number: ${coloring.chromaticNumber}`);
console.log(`Execution Time: ${coloring.executionTime}ms`);
console.log(`Algorithm: ${coloring.algorithm}`);
```

### Conflict Detection (`src/services/algorithms/conflict-detector.ts`)

Automatically detects three types of conflicts in schedules:

1. **Faculty Conflicts**: Same faculty assigned to multiple classes at same time
2. **Classroom Conflicts**: Same classroom double-booked
3. **Section Conflicts**: Same section in multiple classes at same time

**Usage Example:**
```typescript
import { ConflictDetectorService } from '@/services/algorithms/conflict-detector';

const conflicts = ConflictDetectorService.detectAllConflicts(schedule);
const stats = ConflictDetectorService.getConflictStatistics(conflicts);

console.log(`Total Conflicts: ${stats.total}`);
console.log(`Faculty Conflicts: ${stats.byType.faculty}`);
console.log(`Classroom Conflicts: ${stats.byType.classroom}`);
console.log(`Section Conflicts: ${stats.byType.section}`);
```

### Graph Construction (`src/services/algorithms/graph-construction.ts`)

Converts scheduling problem data into graph representation.

**Graph Components:**
- **Vertices**: Faculty, classrooms, sections, timeslots
- **Edges**: Classes (connections between resources)
- **Colors**: Time slots (assignment result)

**Usage Example:**
```typescript
import { GraphConstructionService } from '@/services/algorithms/graph-construction';

const graph = GraphConstructionService.buildSchedulingGraph(
  faculty,
  classrooms,
  sections,
  subjects
);

const stats = GraphConstructionService.getGraphStatistics(graph);
const isConnected = GraphConstructionService.isConnected(graph);
```

## 🎯 Timetable Generation Service

Main orchestrator for the entire timetable generation process.

**Process Flow:**
1. Build graph from input data
2. Apply edge coloring algorithm
3. Map colors to time slots
4. Detect conflicts
5. Calculate statistics

**Usage Example:**
```typescript
import { TimetableGenerationService } from '@/services/timetable-generation';

const timetable = TimetableGenerationService.generateTimetable(
  faculty,
  classrooms,
  sections,
  subjects,
  timeSlots,
  constraints
);

const validation = TimetableGenerationService.validateTimetable(timetable);
const report = TimetableGenerationService.generateReport(timetable);
```

## 📊 Database Models

Type-safe interfaces for database documents:

- **Faculty**: Faculty members with specialization and availability
- **Subject**: Courses with credits and assigned faculty
- **Classroom**: Physical spaces with capacity and equipment
- **Section**: Student groups assigned to subjects
- **Timetable**: Generated schedules and metadata
- **ScheduleEntry**: Individual class slots
- **ScheduleConflict**: Detected conflicts with resolution history
- **Constraint**: Scheduling rules and preferences
- **User**: Admin/staff user accounts
- **AuditLog**: Activity tracking

## 🛠️ Utility Functions

Backend helper functions in `src/utils/backend-helpers.ts`:

### Time Management
- `formatTimeSlot()` - Format time range (HH:MM-HH:MM)
- `parseTimeSlot()` - Parse time slot string
- `timeSlotOverlap()` - Check if time slots overlap
- `getNextTimeSlot()` - Get following time slot
- `getPreviousTimeSlot()` - Get preceding time slot
- `calculateDuration()` - Duration between times in minutes

### Time Validation
- `isValidTimeFormat()` - Validate HH:MM format
- `isValidTimeSlotFormat()` - Validate HH:MM-HH:MM format

### Data Processing
- `generateId()` - Generate unique IDs
- `chunkArray()` - Batch array into chunks
- `deepClone()` - Deep copy objects
- `getUnique()` - Remove duplicates
- `sortByProperty()` - Sort array by property
- `groupByProperty()` - Group array by property
- `getStats()` - Calculate min/max/avg/sum

### Formatting
- `formatBytes()` - Convert bytes to KB/MB/GB
- `formatDuration()` - Format milliseconds to readable time

## 🔄 Integration Points

### Firebase Integration
```typescript
// Initialize Firebase
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
```

### Google GenKit Integration
```typescript
// Use GenKit for AI-powered conflict resolution
import { ai } from '@/ai/genkit';

const suggestion = await ai.generate({
  prompt: conflictDescription
});
```

### Next.js Server Actions
```typescript
// Server actions for form submissions and mutations
'use server'

export async function generateTimetable(formData: FormData) {
  // Implementation
}
```

## 📈 Performance Considerations

### Algorithm Performance
- **DSATUR**: Recommended for most cases (high quality, reasonable speed)
- **Welsh-Powell**: Balance between speed and quality
- **Greedy**: For rapid iterations during development

### Optimization Tips
- Use DSATUR for initial generation (O(V²) time)
- Cache generated graphs for quick re-coloring
- Batch conflict detection queries
- Implement pagination for large datasets
- Use indexing on frequently queried fields (Firebase Firestore)

## 🧪 Testing Backend Services

### Test Graph Coloring
```typescript
import { EdgeColoringService } from '@/services/algorithms/edge-coloring';

const testGraph = {
  vertices: new Set(['A', 'B', 'C', 'D']),
  edges: [
    { id: '1', from: 'A', to: 'B' },
    { id: '2', from: 'B', to: 'C' },
    { id: '3', from: 'C', to: 'D' }
  ],
  adjacencyList: new Map([
    ['A', ['B']],
    ['B', ['A', 'C']],
    ['C', ['B', 'D']],
    ['D', ['C']]
  ])
};

const result = EdgeColoringService.dsaturColoring(testGraph);
const isValid = EdgeColoringService.validateColoring(testGraph, result.coloring);
```

### Test Conflict Detection
```typescript
import { ConflictDetectorService } from '@/services/algorithms/conflict-detector';

const schedule = [
  {
    id: '1',
    faculty: 'Dr. Smith',
    day: 'Monday',
    timeSlot: '09:00-10:00',
    // ...
  }
];

const conflicts = ConflictDetectorService.detectAllConflicts(schedule);
```

## 🚀 Deployment Considerations

- Build optimizations in `next.config.ts`
- Environment variables for API keys and database connections
- Error handling and logging strategy
- Rate limiting for API endpoints
- Database indexing for performance
- Backup and recovery procedures

---

For more details on specific components, refer to individual service documentation in the codebase.
