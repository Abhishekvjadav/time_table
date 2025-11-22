# Backend Project Structure

## Complete Backend File Tree

```
src/
├── api/
│   └── routes/
│       ├── timetable.ts              # Timetable CRUD operations
│       │   ├── generateTimetable()
│       │   ├── getTimetable()
│       │   ├── updateTimetable()
│       │   ├── exportTimetable()
│       │   ├── getAllTimetables()
│       │   └── deleteTimetable()
│       │
│       ├── conflicts.ts              # Conflict management
│       │   ├── detectConflicts()
│       │   ├── getConflicts()
│       │   ├── proposeResolution()
│       │   ├── applyResolution()
│       │   ├── getResolutionHistory()
│       │   └── batchResolveConflicts()
│       │
│       └── resources.ts              # Resource management
│           ├── Faculty operations
│           │   ├── createFaculty()
│           │   ├── getFaculty()
│           │   ├── getAllFaculty()
│           │   ├── updateFaculty()
│           │   └── deleteFaculty()
│           ├── Subject operations
│           │   ├── createSubject()
│           │   └── getAllSubjects()
│           ├── Classroom operations
│           │   ├── createClassroom()
│           │   └── getAllClassrooms()
│           └── Section operations
│               ├── createSection()
│               └── getAllSections()
│
├── services/
│   ├── algorithms/
│   │   ├── edge-coloring.ts         # Graph coloring algorithms
│   │   │   ├── EdgeColoringService
│   │   │   │   ├── greedyEdgeColoring()
│   │   │   │   ├── welshPowellColoring()
│   │   │   │   ├── dsaturColoring()
│   │   │   │   ├── validateColoring()
│   │   │   │   └── getChromaticPolynomialUpperBound()
│   │   │   └── Time Complexity: O(V²)
│   │   │
│   │   ├── conflict-detector.ts     # Conflict detection
│   │   │   ├── ConflictDetectorService
│   │   │   │   ├── detectAllConflicts()
│   │   │   │   ├── detectFacultyConflicts()
│   │   │   │   ├── detectClassroomConflicts()
│   │   │   │   ├── detectSectionConflicts()
│   │   │   │   ├── calculateSeverity()
│   │   │   │   └── getConflictStatistics()
│   │   │   └── Output: Conflict[]
│   │   │
│   │   └── graph-construction.ts    # Graph building
│   │       ├── GraphConstructionService
│   │       │   ├── buildSchedulingGraph()
│   │       │   ├── addConstraints()
│   │       │   ├── getGraphStatistics()
│   │       │   ├── isConnected()
│   │       │   └── exportToJSON()
│   │       └── Data Structures: TimetableGraph
│   │
│   ├── timetable-generation.ts      # Main orchestrator
│   │   ├── TimetableGenerationService
│   │   │   ├── generateTimetable()    # Main entry point
│   │   │   ├── mapColorsToSchedule()
│   │   │   ├── calculateUtilizationRate()
│   │   │   ├── validateTimetable()
│   │   │   └── generateReport()
│   │   └── Output: GeneratedTimetable
│   │
│   └── index.ts                     # Service exports
│
├── db/
│   └── models.ts                    # Database type definitions
│       ├── Faculty interface
│       ├── Subject interface
│       ├── Classroom interface
│       ├── Section interface
│       ├── Timetable interface
│       ├── ScheduleEntry interface
│       ├── ScheduleConflict interface
│       ├── User interface
│       ├── Constraint interface
│       ├── Preference interface
│       └── AuditLog interface
│
├── utils/
│   └── backend-helpers.ts           # Utility functions
│       ├── ID generation
│       │   └── generateId()
│       ├── Time management
│       │   ├── formatTimeSlot()
│       │   ├── parseTimeSlot()
│       │   ├── timeSlotOverlap()
│       │   ├── calculateDuration()
│       │   ├── getNextTimeSlot()
│       │   └── getPreviousTimeSlot()
│       ├── Time validation
│       │   ├── isValidTimeFormat()
│       │   └── isValidTimeSlotFormat()
│       ├── Day utilities
│       │   ├── getDayIndex()
│       │   └── getDaysOfWeek()
│       ├── Email validation
│       │   └── isValidEmail()
│       ├── Data processing
│       │   ├── chunkArray()
│       │   ├── deepClone()
│       │   ├── mergeObjects()
│       │   ├── getUnique()
│       │   ├── sortByProperty()
│       │   ├── groupByProperty()
│       │   └── getStats()
│       └── Formatting
│           ├── formatBytes()
│           └── formatDuration()
│
└── ai/                              # AI/GenKit integration
    ├── genkit.ts                    # GenKit configuration
    ├── dev.ts                       # Development setup
    └── flows/
        ├── ai-chatbot-assistance.ts
        └── resolve-scheduling-conflicts.ts

docs/
├── blueprint.md                     # Project specifications
├── backend.md                       # Detailed backend docs
├── backend-quickstart.md            # Quick start guide
├── backend-configuration.md         # Configuration examples
├── services-overview.md             # Services summary
└── backend-structure.md             # This file
```

## Data Flow Architecture

### Timetable Generation Flow

```
1. Input Collection
   ├── Faculty List
   ├── Subject List
   ├── Classroom List
   ├── Section List
   └── Time Slots
        │
        ▼
2. Graph Construction
   └── GraphConstructionService.buildSchedulingGraph()
        │
        ├── Create Vertices: Faculty, Classrooms, Sections
        └── Create Edges: Classes connecting resources
        │
        ▼
3. Algorithm Application
   └── EdgeColoringService.dsaturColoring()
        │
        ├── Vertex Coloring (assign time slots)
        ├── Validation (check no adjacent vertices same color)
        └── Metrics (chromatic number, execution time)
        │
        ▼
4. Schedule Mapping
   └── TimetableGenerationService.mapColorsToSchedule()
        │
        ├── Map colors to time slots
        ├── Map slots to days
        └── Create ScheduleEntry objects
        │
        ▼
5. Conflict Detection
   └── ConflictDetectorService.detectAllConflicts()
        │
        ├── Check Faculty Conflicts
        ├── Check Classroom Conflicts
        ├── Check Section Conflicts
        └── Severity Calculation
        │
        ▼
6. Statistics & Reporting
   └── TimetableGenerationService.generateReport()
        │
        ├── Timetable ID
        ├── Conflict Count
        ├── Utilization Rate
        └── Generation Time
        │
        ▼
Output: GeneratedTimetable {
  id,
  schedule: ScheduleEntry[],
  conflicts: Conflict[],
  stats
}
```

### Conflict Resolution Flow

```
Conflict Detected
        │
        ▼
ConflictDetectorService.detectAllConflicts()
        │
        ├── Identify Type (faculty/classroom/section)
        ├── Calculate Severity
        └── Suggest Resolution
        │
        ▼
Resolution Proposal
        │
        ├── AI Chatbot Assistance (via GenKit)
        └── Manual Review (admin)
        │
        ▼
Apply Resolution
        │
        ├── Swap Resources
        ├── Reschedule Classes
        └── Alternate Classroom
        │
        ▼
Re-validate Timetable
        │
        ├── Run conflict detection again
        └── Verify no new conflicts introduced
        │
        ▼
Status: Resolved/Unresolved
```

## Service Interaction Map

```
┌─────────────────────────────────────────────────────────────┐
│  API Routes (Presentation Layer)                            │
│  ├─ timetable.ts (CRUD)                                     │
│  ├─ conflicts.ts (Detection & Resolution)                   │
│  └─ resources.ts (Faculty, Subject, etc.)                   │
└──────────┬──────────────────────┬─────────────────────┬─────┘
           │                      │                     │
      ┌────▼────┐          ┌──────▼──────┐       ┌─────▼─────┐
      │Timetable│          │ Conflict    │       │  Resource │
      │Generation          │ Detector    │       │ Management│
      └──┬────┬─┘          └──┬─────┬────┘       └────┬──────┘
         │    │               │     │                 │
    ┌────▼─┐  │          ┌────▼─┐  │                 │
    │Graph │  │          │Stats │  │                 │
    │Const.│  │          └──────┘  │                 │
    └──────┘  │                     │                 │
         │    └─────────────────────┼─────────────────┘
         │                          │
    ┌────▼──────────────────────────▼─────────────────┐
    │  Algorithm Layer                                │
    │  ├─ EdgeColoringService (DSATUR, etc.)         │
    │  ├─ ConflictDetectorService (3 detection types)│
    │  └─ GraphConstructionService (Vertex/Edge mgmt)│
    └────┬──────────────────────────────────────────┘
         │
    ┌────▼──────────────────────────────────────────┐
    │  Utility Layer                                │
    │  ├─ Time slot utilities                       │
    │  ├─ Validation helpers                        │
    │  ├─ Data transformations                      │
    │  └─ Performance utilities                     │
    └───────────────────────────────────────────────┘
         │
    ┌────▼──────────────────────────────────────────┐
    │  Database / External Services                 │
    │  ├─ Firebase Firestore (Persistence)          │
    │  ├─ Google GenKit (AI Services)               │
    │  └─ Export Services (PDF, Excel)              │
    └───────────────────────────────────────────────┘
```

## Algorithm Complexity Analysis

### Edge Coloring (DSATUR)
- **Time Complexity**: O(V²)
- **Space Complexity**: O(V + E)
- **Best Case**: O(V log V) with optimized data structures
- **Worst Case**: O(V²) for dense graphs

### Conflict Detection
- **Faculty Conflicts**: O(E × log E) where E = schedule entries
- **Classroom Conflicts**: O(E × log E)
- **Section Conflicts**: O(E × log E)
- **Total**: O(E × log E)

### Graph Construction
- **Time**: O(V + E)
- **Space**: O(V + E)
- **V** = total resources (faculty + classrooms + sections)
- **E** = number of classes

## Type System Overview

```typescript
// Core Input Types
Faculty → {id, name, email, department, maxHoursPerWeek}
Subject → {id, code, name, credits, faculty[], semester}
Classroom → {id, code, capacity, floor, equipment}
Section → {id, code, department, semester, subjects[]}
TimeSlot → "HH:MM-HH:MM"

// Processing Types
Graph → {vertices: Map, edges: Edge[], adjacencyList}
Coloring → Map<VertexId, ColorNumber>
Schedule Entry → {day, startTime, endTime, faculty, subject, ...}

// Output Types
GeneratedTimetable → {id, schedule[], conflicts[], stats}
Conflict → {id, type, severity, description, affectedEntries[]}
Report → {summary, stats, isValid, algorithm}
```

## Performance Benchmarks (Estimated)

### Small Instance (100 classes)
- Graph Construction: ~5ms
- DSATUR Coloring: ~50ms
- Conflict Detection: ~5ms
- Total: ~60ms

### Medium Instance (500 classes)
- Graph Construction: ~25ms
- DSATUR Coloring: ~250ms
- Conflict Detection: ~25ms
- Total: ~300ms

### Large Instance (1000+ classes)
- Graph Construction: ~50ms
- DSATUR Coloring: ~500ms+
- Conflict Detection: ~50ms
- Total: ~600ms+

## File Dependencies Map

```
timetable.ts
    └── TimetableGenerationService
        ├── GraphConstructionService
        ├── EdgeColoringService
        └── ConflictDetectorService
            └── (each has their own utilities)

conflicts.ts
    └── ConflictDetectorService
        └── backend-helpers.ts (time utilities)

resources.ts
    ├── (individual service calls)
    └── models.ts (type definitions)
```

---

**Backend Implementation Status**: ✅ Complete with all core services

**Ready for**:
- ✅ Integration testing
- ✅ Database connection
- ✅ API deployment
- ✅ Performance optimization
- ✅ AI chatbot integration

---

Last Updated: November 2025
