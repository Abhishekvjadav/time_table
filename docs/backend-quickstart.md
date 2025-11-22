# Backend Quick Start Guide

## Getting Started with Backend Development

### 1. Initial Setup

```bash
# Clone and install
git clone <repository-url>
cd time_tabel
npm install

# Set up environment
cp .env.example .env.local

# Configure your Firebase and GenKit credentials in .env.local
```

### 2. Start Development Server

```bash
# Start Next.js dev server with Turbopack
npm run dev

# In another terminal, start GenKit development server
npm run genkit:dev

# Server runs on http://localhost:9002
```

### 3. Project Structure Quick Reference

```
src/
├── api/routes/           # API endpoint handlers
├── services/             # Business logic & algorithms
├── db/                   # Database models
├── utils/                # Helper functions
└── lib/                  # Data and utilities
```

## Common Development Tasks

### Task 1: Creating a New API Route

```typescript
// src/api/routes/new-feature.ts
import { z } from 'zod';

const InputSchema = z.object({
  name: z.string(),
  // ... add fields
});

export async function newFeature(input: any) {
  try {
    const validatedInput = InputSchema.parse(input);
    
    // Implement logic
    
    return {
      success: true,
      data: {},
    };
  } catch (error) {
    console.error('Error:', error);
    throw new Error('Failed to process request');
  }
}
```

### Task 2: Using Graph Coloring Algorithm

```typescript
import { GraphConstructionService, EdgeColoringService } from '@/services';

// Build graph from data
const graph = GraphConstructionService.buildSchedulingGraph(
  faculty,
  classrooms,
  sections,
  subjects
);

// Apply algorithm
const coloring = EdgeColoringService.dsaturColoring(graph);

console.log(`Chromatic Number: ${coloring.chromaticNumber}`);
console.log(`Time: ${coloring.executionTime}ms`);
```

### Task 3: Detecting Conflicts

```typescript
import { ConflictDetectorService } from '@/services';

// Detect all conflicts
const conflicts = ConflictDetectorService.detectAllConflicts(schedule);

// Get statistics
const stats = ConflictDetectorService.getConflictStatistics(conflicts);

console.log(`Total: ${stats.total}`);
console.log(`High Severity: ${stats.bySeverity.high}`);
```

### Task 4: Generating a Complete Timetable

```typescript
import { TimetableGenerationService } from '@/services';

// Generate timetable
const timetable = TimetableGenerationService.generateTimetable(
  faculty,
  classrooms,
  sections,
  subjects,
  timeSlots,
  constraints
);

// Validate
const validation = TimetableGenerationService.validateTimetable(timetable);

if (validation.isValid) {
  console.log('Timetable is valid!');
} else {
  console.log('Validation errors:', validation.errors);
}

// Get report
const report = TimetableGenerationService.generateReport(timetable);
console.log(JSON.stringify(report, null, 2));
```

## Working with Services

### Service Layer Organization

```
services/
├── algorithms/
│   ├── edge-coloring.ts      # Multiple graph coloring algorithms
│   ├── conflict-detector.ts  # Conflict detection logic
│   └── graph-construction.ts # Graph building
├── timetable-generation.ts   # Main orchestrator
└── index.ts                  # Central exports
```

### Common Service Imports

```typescript
// Import services
import {
  EdgeColoringService,
  ConflictDetectorService,
  GraphConstructionService,
  TimetableGenerationService,
} from '@/services';

// Use them
const result = EdgeColoringService.dsaturColoring(graph);
```

## API Route Implementation Pattern

```typescript
// 1. Define schema
const RequestSchema = z.object({
  field1: z.string(),
  field2: z.number(),
});

// 2. Type it
export type RequestInput = z.infer<typeof RequestSchema>;

// 3. Implement handler
export async function handleRequest(input: RequestInput) {
  try {
    // Validate
    const validated = RequestSchema.parse(input);
    
    // Process
    const result = await doSomething(validated);
    
    // Return
    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error('Error:', error);
    throw new Error('Failed to handle request');
  }
}
```

## Testing Your Changes

### Unit Test Example

```typescript
// Test graph coloring
import { EdgeColoringService } from '@/services';

const graph = {
  vertices: new Set(['A', 'B', 'C']),
  edges: [
    { id: '1', from: 'A', to: 'B' },
    { id: '2', from: 'B', to: 'C' },
  ],
  adjacencyList: new Map([
    ['A', ['B']],
    ['B', ['A', 'C']],
    ['C', ['B']],
  ]),
};

const result = EdgeColoringService.dsaturColoring(graph);
const isValid = EdgeColoringService.validateColoring(graph, result.coloring);

console.assert(isValid, 'Coloring should be valid');
console.assert(result.chromaticNumber <= 3, 'Chromatic number should be <= 3');
```

### Integration Test Example

```typescript
// Test complete timetable generation
import { TimetableGenerationService } from '@/services';

const mockFaculty = [
  { id: '1', name: 'Dr. Smith', maxHoursPerWeek: 20 },
];

const mockSubjects = [
  { id: '1', code: 'CS101', credits: 3, faculty: ['1'] },
];

const timetable = TimetableGenerationService.generateTimetable(
  mockFaculty,
  mockClassrooms,
  mockSections,
  mockSubjects,
  timeSlots
);

console.log('Generated timetable:', timetable.id);
console.log('Conflicts:', timetable.conflicts.length);
```

## Debugging Tips

### Enable Debug Logging

```typescript
// In your code
console.log('Debug:', JSON.stringify(data, null, 2));

// Or set LOG_LEVEL
// LOG_LEVEL=debug npm run dev
```

### Performance Profiling

```typescript
const start = performance.now();

// Your code here
const result = EdgeColoringService.dsaturColoring(graph);

const end = performance.now();
console.log(`Took ${end - start}ms`);
```

### Testing Locally with Different Algorithms

```typescript
import { EdgeColoringService } from '@/services';

const algorithms = [
  { name: 'Greedy', fn: EdgeColoringService.greedyEdgeColoring },
  { name: 'Welsh-Powell', fn: EdgeColoringService.welshPowellColoring },
  { name: 'DSATUR', fn: EdgeColoringService.dsaturColoring },
];

for (const algo of algorithms) {
  const result = algo.fn(graph);
  console.log(`${algo.name}: ${result.chromaticNumber} colors in ${result.executionTime}ms`);
}
```

## Database Operations

### Adding to Models

1. Update the model interface in `src/db/models.ts`
2. Add migration if using traditional database
3. Update service layer functions

```typescript
// src/db/models.ts
export interface NewModel {
  id: string;
  field1: string;
  field2: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### Querying Data

```typescript
// Using Firebase (example)
import { getFirestore, collection, query, where } from 'firebase/firestore';

const db = getFirestore();
const q = query(
  collection(db, 'faculty'),
  where('department', '==', 'CSE')
);

// TODO: Implement actual database queries
```

## Common Issues and Solutions

| Issue | Solution |
|-------|----------|
| Timeout generating timetable | Try simpler algorithm (greedy) or smaller dataset |
| High memory usage | Use pagination, chunk large arrays |
| Many conflicts detected | Adjust constraints, add more resources |
| Algorithm producing sub-optimal colors | Use DSATUR instead of greedy |

## Performance Optimization Checklist

- [ ] Use DSATUR for production (not greedy)
- [ ] Implement caching for frequently accessed data
- [ ] Paginate large result sets
- [ ] Use batch operations for database writes
- [ ] Profile algorithm performance with real data
- [ ] Consider memoization for expensive computations

## Next Steps

1. Read the [Backend Architecture](./backend.md) documentation
2. Review algorithm implementations in `src/services/algorithms/`
3. Check existing API routes in `src/api/routes/`
4. Run the dev server and explore the endpoints
5. Start building new features!

## Useful Commands

```bash
npm run dev              # Start dev server
npm run genkit:dev       # Start GenKit server
npm run build            # Build for production
npm run typecheck        # Run TypeScript type checking
npm run lint             # Run ESLint
npm start                # Start production server
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Graph Coloring Algorithms](https://en.wikipedia.org/wiki/Graph_coloring)
- [GenKit Documentation](https://firebase.google.com/docs/genkit)
- [Firebase Firestore](https://firebase.google.com/docs/firestore)
- [Zod Validation](https://zod.dev)

---

**Questions?** Check the [Backend Architecture](./backend.md) for more detailed information.
