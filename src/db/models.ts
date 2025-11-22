/**
 * Database Models
 * Type definitions for database collections/tables
 */

// Faculty Model
export interface Faculty {
  id: string;
  name: string;
  email: string;
  department: string;
  specialization: string;
  maxHoursPerWeek: number;
  createdAt: Date;
  updatedAt: Date;
}

// Subject Model
export interface Subject {
  id: string;
  code: string;
  name: string;
  credits: number;
  department: string;
  semester: number;
  faculty: string[]; // Faculty IDs
  sections?: string[]; // Section IDs
  createdAt: Date;
  updatedAt: Date;
}

// Classroom Model
export interface Classroom {
  id: string;
  code: string;
  capacity: number;
  floor: number;
  hasProjector: boolean;
  hasLabEquipment: boolean;
  building?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Section Model
export interface Section {
  id: string;
  code: string;
  department: string;
  semester: number;
  studentCount: number;
  subjects: string[]; // Subject IDs
  advisor?: string; // Faculty ID
  createdAt: Date;
  updatedAt: Date;
}

// Timetable Model
export interface Timetable {
  id: string;
  name: string;
  schedule: ScheduleEntry[];
  metadata: {
    createdAt: Date;
    updatedAt: Date;
    generatedAt?: Date;
    generatedBy?: string;
  };
  status: 'draft' | 'published' | 'archived';
  conflicts: string[]; // Conflict IDs
  stats: {
    totalClasses: number;
    utilizationRate: number;
    conflictCount: number;
    generationTime: number;
  };
}

// Schedule Entry Model
export interface ScheduleEntry {
  id: string;
  timetableId: string;
  faculty: string;
  subject: string;
  classroom: string;
  section: string;
  day: string;
  startTime: string;
  endTime: string;
  credits?: number;
  notes?: string;
}

// Conflict Model
export interface ScheduleConflict {
  id: string;
  timetableId: string;
  type: 'faculty' | 'classroom' | 'section';
  severity: 'low' | 'medium' | 'high';
  description: string;
  affectedEntries: string[]; // ScheduleEntry IDs
  suggestedResolution?: string;
  resolved: boolean;
  resolutionApplied?: {
    strategy: string;
    timestamp: Date;
    appliedBy?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

// User Model (for admin/staff)
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'staff' | 'faculty';
  department?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Audit Log Model
export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resourceType: string;
  resourceId: string;
  changes?: {
    before: Record<string, any>;
    after: Record<string, any>;
  };
  timestamp: Date;
}

// Constraint Model
export interface Constraint {
  id: string;
  timetableId: string;
  type: string;
  rule: {
    resource: string;
    condition: string;
    value: any;
  };
  priority: 'must' | 'should' | 'nice-to-have';
  enabled: boolean;
  createdAt: Date;
}

// Preference Model
export interface Preference {
  id: string;
  faculty?: string;
  section?: string;
  type: string;
  value: any;
  priority: number;
  createdAt: Date;
}
