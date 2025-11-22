# Frontend Integration Guide - Using Backend API

## 📚 Overview

This guide shows how to integrate the backend API into your frontend components using the new `api-client.ts` service.

## 📍 API Client Location

**File**: `src/services/api-client.ts`

## 🎯 Quick Example

### Before (Mock Data)
```typescript
// Using hardcoded mock data
const mockFaculties = [
  { id: '1', name: 'Dr. John', email: 'john@uni.edu' },
  { id: '2', name: 'Dr. Jane', email: 'jane@uni.edu' },
];

const faculties = mockFaculties;
```

### After (Backend API)
```typescript
import { apiClient } from '@/services/api-client';

// Get real data from backend
const response = await apiClient.getAllFaculty();
const faculties = response.data;
```

## 🔧 Implementation Examples

### 1. Display List of Faculties

**File**: `src/components/dashboard/faculty-list.tsx`

```typescript
'use client';
import { useEffect, useState } from 'react';
import { apiClient } from '@/services/api-client';

export function FacultyList() {
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFaculties = async () => {
      try {
        setLoading(true);
        const response = await apiClient.getAllFaculty();
        if (response.success) {
          setFaculties(response.data);
        } else {
          setError(response.message || 'Failed to fetch faculties');
        }
      } catch (err) {
        setError('Error connecting to server');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFaculties();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Faculties</h2>
      <ul>
        {faculties.map((faculty: any) => (
          <li key={faculty._id}>
            {faculty.name} - {faculty.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### 2. Create New Faculty

**File**: `src/components/dashboard/faculty-form.tsx`

```typescript
'use client';
import { useState } from 'react';
import { apiClient } from '@/services/api-client';
import { useToast } from '@/hooks/use-toast';

export function FacultyForm() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    specialization: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await apiClient.createFaculty(formData);
      
      if (response.success) {
        toast({
          title: 'Success',
          description: 'Faculty created successfully',
        });
        setFormData({ name: '', email: '', department: '', specialization: '' });
        // Refresh list here
      } else {
        toast({
          title: 'Error',
          description: response.message,
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create faculty',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Department"
        value={formData.department}
        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Specialization"
        value={formData.specialization}
        onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Faculty'}
      </button>
    </form>
  );
}
```

### 3. Display & Manage Timetables

**File**: `src/components/dashboard/timetable-view.tsx`

```typescript
'use client';
import { useEffect, useState } from 'react';
import { apiClient } from '@/services/api-client';

export function TimetableView() {
  const [timetables, setTimetables] = useState([]);
  const [selectedTimetable, setSelectedTimetable] = useState(null);
  const [conflicts, setConflicts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTimetables();
  }, []);

  const fetchTimetables = async () => {
    try {
      const response = await apiClient.getAllTimetables();
      if (response.success) {
        setTimetables(response.data);
      }
    } catch (error) {
      console.error('Error fetching timetables:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTimetable = async (timetableId: string) => {
    const response = await apiClient.getTimetableById(timetableId);
    if (response.success) {
      setSelectedTimetable(response.data);
      // Detect conflicts
      detectConflicts(timetableId);
    }
  };

  const detectConflicts = async (timetableId: string) => {
    try {
      const response = await apiClient.detectConflicts(timetableId);
      if (response.success) {
        setConflicts(response.data);
      }
    } catch (error) {
      console.error('Error detecting conflicts:', error);
    }
  };

  const publishTimetable = async (timetableId: string) => {
    try {
      const response = await apiClient.publishTimetable(timetableId);
      if (response.success) {
        fetchTimetables();
      }
    } catch (error) {
      console.error('Error publishing timetable:', error);
    }
  };

  if (loading) return <div>Loading timetables...</div>;

  return (
    <div className="space-y-4">
      <h2>Timetables</h2>
      
      {/* Timetable List */}
      <div className="grid grid-cols-3 gap-4">
        {timetables.map((tt: any) => (
          <div
            key={tt._id}
            onClick={() => handleSelectTimetable(tt._id)}
            className="p-4 border rounded cursor-pointer hover:bg-gray-100"
          >
            <h3>{tt.name}</h3>
            <p>Semester: {tt.semester}</p>
            <p>Status: {tt.status}</p>
          </div>
        ))}
      </div>

      {/* Selected Timetable Details */}
      {selectedTimetable && (
        <div className="p-4 border rounded">
          <h3>{selectedTimetable.name}</h3>
          <p>Total Classes: {selectedTimetable.scheduleEntries.length}</p>
          
          {/* Conflicts Section */}
          {conflicts.length > 0 && (
            <div className="mt-4 p-4 bg-red-100 rounded">
              <h4 className="font-bold">⚠️ Conflicts Found: {conflicts.length}</h4>
              <ul>
                {conflicts.map((conflict: any) => (
                  <li key={conflict._id} className="text-sm mt-2">
                    <strong>{conflict.type}</strong>: {conflict.description}
                    <p className="text-xs">Severity: {conflict.severity}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            onClick={() => publishTimetable(selectedTimetable._id)}
            disabled={selectedTimetable.status === 'published'}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
          >
            {selectedTimetable.status === 'published' ? 'Published' : 'Publish'}
          </button>
        </div>
      )}
    </div>
  );
}
```

### 4. Conflict Resolver

**File**: `src/components/dashboard/conflict-resolver.tsx`

```typescript
'use client';
import { useEffect, useState } from 'react';
import { apiClient } from '@/services/api-client';

export function ConflictResolver() {
  const [allConflicts, setAllConflicts] = useState([]);
  const [resolving, setResolving] = useState<string | null>(null);

  useEffect(() => {
    fetchConflicts();
  }, []);

  const fetchConflicts = async () => {
    try {
      const response = await apiClient.getAllConflicts();
      if (response.success) {
        setAllConflicts(response.data.filter((c: any) => !c.resolved));
      }
    } catch (error) {
      console.error('Error fetching conflicts:', error);
    }
  };

  const handleResolveConflict = async (conflictId: string) => {
    try {
      setResolving(conflictId);
      const response = await apiClient.resolveConflict(
        conflictId,
        'Resolved by admin'
      );
      if (response.success) {
        fetchConflicts();
      }
    } catch (error) {
      console.error('Error resolving conflict:', error);
    } finally {
      setResolving(null);
    }
  };

  return (
    <div className="space-y-4">
      <h2>Unresolved Conflicts: {allConflicts.length}</h2>
      
      {allConflicts.map((conflict: any) => (
        <div key={conflict._id} className="p-4 border border-red-300 rounded">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-bold">{conflict.type.toUpperCase()}</h4>
              <p>{conflict.description}</p>
              <p className="text-sm text-gray-600">
                Severity: <span className="font-bold">{conflict.severity}</span>
              </p>
            </div>
            <button
              onClick={() => handleResolveConflict(conflict._id)}
              disabled={resolving === conflict._id}
              className="px-3 py-1 bg-green-500 text-white rounded"
            >
              {resolving === conflict._id ? 'Resolving...' : 'Mark Resolved'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
```

### 5. With React Hook Form (Recommended)

**File**: `src/components/forms/faculty-form-advanced.tsx`

```typescript
'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { apiClient } from '@/services/api-client';
import { useToast } from '@/hooks/use-toast';

const facultySchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().email('Invalid email'),
  department: z.string().min(1, 'Department is required'),
  specialization: z.string().min(1, 'Specialization is required'),
  availableHours: z.array(z.string()).default([]),
});

type FacultyFormData = z.infer<typeof facultySchema>;

export function FacultyFormAdvanced() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FacultyFormData>({
    resolver: zodResolver(facultySchema),
  });

  const onSubmit = async (data: FacultyFormData) => {
    try {
      const response = await apiClient.createFaculty(data);
      if (response.success) {
        toast({
          title: 'Success',
          description: 'Faculty created successfully',
        });
        reset();
      } else {
        toast({
          title: 'Error',
          description: response.message,
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create faculty',
        variant: 'destructive',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label>Name</label>
        <input {...register('name')} type="text" className="w-full border rounded p-2" />
        {errors.name && <span className="text-red-500">{errors.name.message}</span>}
      </div>

      <div>
        <label>Email</label>
        <input {...register('email')} type="email" className="w-full border rounded p-2" />
        {errors.email && <span className="text-red-500">{errors.email.message}</span>}
      </div>

      <div>
        <label>Department</label>
        <input {...register('department')} type="text" className="w-full border rounded p-2" />
        {errors.department && <span className="text-red-500">{errors.department.message}</span>}
      </div>

      <div>
        <label>Specialization</label>
        <input {...register('specialization')} type="text" className="w-full border rounded p-2" />
        {errors.specialization && (
          <span className="text-red-500">{errors.specialization.message}</span>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-400"
      >
        {isSubmitting ? 'Creating...' : 'Create Faculty'}
      </button>
    </form>
  );
}
```

## 📚 All Available API Methods

```typescript
// Faculty
apiClient.createFaculty(data)
apiClient.getAllFaculty()
apiClient.getFacultyById(id)
apiClient.updateFaculty(id, data)
apiClient.deleteFaculty(id)

// Subject
apiClient.createSubject(data)
apiClient.getAllSubjects()
apiClient.getSubjectById(id)
apiClient.updateSubject(id, data)
apiClient.deleteSubject(id)

// Classroom
apiClient.createClassroom(data)
apiClient.getAllClassrooms()
apiClient.getClassroomById(id)
apiClient.updateClassroom(id, data)
apiClient.deleteClassroom(id)

// Section
apiClient.createSection(data)
apiClient.getAllSections()
apiClient.getSectionById(id)
apiClient.updateSection(id, data)
apiClient.deleteSection(id)

// Timetable
apiClient.createTimetable(data)
apiClient.getAllTimetables()
apiClient.getTimetableById(id)
apiClient.updateTimetable(id, data)
apiClient.deleteTimetable(id)
apiClient.publishTimetable(id)
apiClient.addScheduleEntry(timetableId, entry)
apiClient.removeScheduleEntry(timetableId, entryId)
apiClient.detectConflicts(timetableId)

// Conflict
apiClient.getAllConflicts()
apiClient.getConflictsByTimetable(timetableId)
apiClient.getConflictById(id)
apiClient.resolveConflict(id, resolution)
apiClient.deleteConflict(id)

// Health Check
apiClient.healthCheck()
```

## ⚙️ Configuration

### Environment Variable
**File**: `.env.local`
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Custom Configuration
```typescript
import { ApiClient } from '@/services/api-client';

// Use custom base URL
const customClient = new ApiClient('https://api.example.com');
```

## 🔒 Error Handling Best Practices

```typescript
try {
  const response = await apiClient.getAllFaculty();
  
  if (response.success && response.data) {
    // Use data
    setFaculties(response.data);
  } else {
    // Handle API error
    console.error('API Error:', response.message);
    showErrorToast(response.message);
  }
} catch (error) {
  // Handle network/connection error
  console.error('Network Error:', error);
  showErrorToast('Failed to connect to server');
}
```

## 📝 Type Definitions

All API responses include proper types:
```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}
```

## ✨ Summary

- ✅ Import `apiClient` from `@/services/api-client`
- ✅ Use async/await for API calls
- ✅ Always check `response.success`
- ✅ Handle errors gracefully
- ✅ Show loading states
- ✅ Update UI after successful operations
- ✅ Use Zod validation for forms

---

**Next Steps**:
1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Replace mock data with API calls using examples above
4. Test each feature end-to-end

Ready to integrate! 🚀
