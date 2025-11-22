# Backend Services Overview

## 📦 Services Summary

The TimeWise AI backend is organized into modular services that handle different aspects of timetable generation and management.

## 🗂️ Service Categories

### 1. **Algorithm Services** (`src/services/algorithms/`)

Core algorithms for solving the scheduling problem.

#### Edge Coloring Service
- **File**: `edge-coloring.ts`
- **Purpose**: Graph coloring algorithms for timeslot assignment
- **Algorithms**:
  - Greedy Edge Coloring (Fast, basic)
  - Welsh-Powell (Balanced)
  - DSATUR (Recommended, near-optimal)
- **Use Case**: Primary scheduling algorithm

#### Conflict Detection Service
- **File**: `conflict-detector.ts`
- **Purpose**: Identifies scheduling conflicts
- **Conflict Types**:
  - Faculty conflicts (double booking)
  - Classroom conflicts (room conflicts)
  - Section conflicts (student conflicts)
- **Output**: List of conflicts with severity levels

#### Graph Construction Service
- **File**: `graph-construction.ts`
- **Purpose**: Builds graph representation from scheduling data
- **Components**: Vertices (resources), Edges (classes)
- **Operations**: Graph building, validation, statistics

### 2. **Core Service** (`src/services/`)

#### Timetable Generation Service
- **File**: `timetable-generation.ts`
- **Purpose**: Orchestrates entire timetable generation process
- **Process**:
  1. Build graph from input data
  2. Apply edge coloring algorithm
  3. Map colors to time slots
  4. Detect conflicts
  5. Generate statistics and report
- **Output**: Complete timetable with validation

---

## 📡 API Routes Overview

### Route Categories

#### Timetable Routes (`src/api/routes/timetable.ts`)
- Generate new timetables
- Retrieve timetables
- Update existing timetables
- Export in PDF/Excel
- Delete timetables
- List all timetables

#### Conflict Routes (`src/api/routes/conflicts.ts`)
- Detect conflicts automatically
- Retrieve conflict details
- Propose resolutions
- Apply resolutions
- Track resolution history
- Batch process conflicts

#### Resource Routes (`src/api/routes/resources.ts`)
- Faculty management (CRUD)
- Subject management (CRUD)
- Classroom management (CRUD)
- Section management (CRUD)

---

## 🔧 Database Layer

### Models (`src/db/models.ts`)

TypeScript interfaces for all database entities:

```
Faculty ──────┐
              ├─→ Subject ────────┐
              │                   ├─→ Timetable ──→ ScheduleEntry
Classroom ────┤                   │
              ├─→ Section ────────┘
              │
              └─→ Constraint
```

### Data Flow

```
Input Data (Faculty, Subjects, etc.)
        ↓
Graph Construction Service
        ↓
Edge Coloring Algorithm
        ↓
Timetable Generation Service
        ↓
Conflict Detection
        ↓
Generated Timetable + Conflicts
```

---

## 🛠️ Utilities

### Backend Helpers (`src/utils/backend-helpers.ts`)

Utility functions for common operations:
- Time slot management
- Validation helpers
- Data transformation
- Performance utilities

---

## 🔄 Service Integration Map

```
┌─────────────────────────────────────────────────────────┐
│ API Routes Layer                                        │
├─────────┬──────────────┬────────────────────────────────┤
│ Timetable│ Conflicts   │ Resources                      │
└────┬────┴──────┬───────┴──────────────────┬─────────────┘
     │           │                          │
┌────▼──────┬────▼──────────┬───────────────▼──────┐
│ Timetable  │ Conflict      │ Resource             │
│ Generation │ Detector      │ Management           │
└────┬───────┴────┬──────────┴──────────────────────┘
     │            │
┌────▼──────┬─────▼──────────┬──────────────────────┐
│ Graph      │ Edge Coloring  │ Helper Functions    │
│ Construction
└────────────┴────────────────┴──────────────────────┘
```

---

## 📊 Algorithm Selection Guide

| Algorithm | Speed | Quality | Use Case |
|-----------|-------|---------|----------|
| **Greedy** | ⚡⚡⚡ | ⭐⭐ | Rapid prototyping, development |
| **Welsh-Powell** | ⚡⚡ | ⭐⭐⭐ | Balanced approach |
| **DSATUR** | ⚡ | ⭐⭐⭐⭐ | Production, important schedules |

---

## 🚀 Quick Implementation Path

### 1. Data Input
```typescript
// Collect faculty, subjects, classrooms, sections
const faculty = [{ id: '1', name: 'Dr. Smith', ... }];
const subjects = [{ id: '1', code: 'CS101', ... }];
```

### 2. Graph Construction
```typescript
const graph = GraphConstructionService.buildSchedulingGraph(
  faculty, classrooms, sections, subjects
);
```

### 3. Algorithm Application
```typescript
const coloring = EdgeColoringService.dsaturColoring(graph);
```

### 4. Timetable Generation
```typescript
const timetable = TimetableGenerationService.generateTimetable(
  faculty, classrooms, sections, subjects, timeSlots
);
```

### 5. Conflict Handling
```typescript
const conflicts = ConflictDetectorService.detectAllConflicts(
  timetable.schedule
);
```

---

## 📈 Performance Metrics

### Expected Performance

| Operation | Time | Space |
|-----------|------|-------|
| Graph Construction (1000 classes) | ~100ms | ~5MB |
| DSATUR Coloring | ~500ms | ~10MB |
| Conflict Detection | ~50ms | ~2MB |
| Total Generation | ~700ms | ~15MB |

### Optimization Strategies

1. **Caching**: Cache frequently generated graphs
2. **Batching**: Process multiple timetables together
3. **Algorithm Choice**: Use DSATUR for quality, Greedy for speed
4. **Pagination**: Handle large datasets incrementally
5. **Indexing**: Database indexes on key fields

---

## 🔐 Security Considerations

- ✅ Input validation using Zod
- ✅ Type safety with TypeScript
- ✅ Error handling with try-catch
- ✅ Logging for audit trails
- ⚠️ TODO: Authentication middleware
- ⚠️ TODO: Authorization checks
- ⚠️ TODO: Rate limiting

---

## 🧪 Testing Strategy

### Unit Tests
- Test individual algorithms
- Test utility functions
- Test data transformations

### Integration Tests
- Test complete timetable generation
- Test conflict detection on generated schedules
- Test API route handling

### Performance Tests
- Benchmark algorithms
- Memory usage profiling
- Load testing

---

## 📚 Further Reading

- [Backend Architecture](./backend.md) - Detailed architecture documentation
- [Quick Start Guide](./backend-quickstart.md) - Get started quickly
- [Configuration Guide](./backend-configuration.md) - Setup and configuration
- Graph Coloring Theory - See Wikipedia and academic papers
- Scheduling Algorithms - Operations Research literature

---

## 📝 Common Patterns

### Service Pattern
```typescript
export class MyService {
  static methodName(param: Type): ReturnType {
    // Implementation
  }
}
```

### API Route Pattern
```typescript
const Schema = z.object({...});

export async function handler(input: any) {
  try {
    const validated = Schema.parse(input);
    // Logic
    return { success: true, data: result };
  } catch (error) {
    throw new Error('Failed to process');
  }
}
```

### Error Handling Pattern
```typescript
try {
  // Operation
} catch (error) {
  console.error('Error context:', error);
  throw new Error('User-friendly error message');
}
```

---

## 🤝 Contributing to Backend

1. Follow existing code patterns
2. Add TypeScript types
3. Validate inputs with Zod
4. Document complex algorithms
5. Test thoroughly
6. Update relevant documentation

---

## 📞 Support

For questions or issues:
1. Check documentation files
2. Review algorithm implementations
3. Check test examples
4. Submit an issue with details

---

**Last Updated**: November 2025
**Version**: 1.0.0
