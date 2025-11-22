/**
 * Timetable Generation Service
 * Orchestrates the entire timetable generation process using algorithms and services
 */

import { EdgeColoringService } from './algorithms/edge-coloring';
import { ConflictDetectorService } from './algorithms/conflict-detector';
import { GraphConstructionService } from './algorithms/graph-construction';

export interface ScheduleSlot {
  day: string;
  startTime: string;
  endTime: string;
  faculty: string;
  subject: string;
  classroom: string;
  section: string;
}

export interface GeneratedTimetable {
  id: string;
  schedule: ScheduleSlot[];
  conflicts: any[];
  stats: {
    totalSlots: number;
    utilizationRate: number;
    conflictCount: number;
    generationTime: number;
    algorithm: string;
  };
}

export class TimetableGenerationService {
  /**
   * Generate complete timetable
   */
  static generateTimetable(
    faculty: any[],
    classrooms: any[],
    sections: any[],
    subjects: any[],
    timeSlots: string[],
    constraints?: any
  ): GeneratedTimetable {
    const startTime = performance.now();

    // Step 1: Build graph representation
    const timetableGraph = GraphConstructionService.buildSchedulingGraph(
      faculty,
      classrooms,
      sections,
      subjects
    );

    // Convert TimetableGraph to EdgeColoring Graph format
    const graph = {
      vertices: new Set(Array.from(timetableGraph.vertices.keys())),
      edges: timetableGraph.edges.map(e => ({
        id: e.id,
        from: e.source,
        to: e.target,
        weight: e.weight || 1
      })),
      adjacencyList: timetableGraph.adjacencyList
    };

    // Step 2: Apply graph coloring algorithm
    const coloringResult = EdgeColoringService.dsaturColoring(graph);

    // Step 3: Map colors to time slots
    const schedule = this.mapColorsToSchedule(
      timetableGraph,
      coloringResult.coloring,
      timeSlots,
      faculty,
      classrooms,
      sections,
      subjects
    );

    // Step 4: Detect conflicts
    const conflicts = ConflictDetectorService.detectAllConflicts(schedule);

    const endTime = performance.now();
    const generationTime = endTime - startTime;

    // Step 5: Calculate statistics
    const stats = {
      totalSlots: schedule.length,
      utilizationRate: this.calculateUtilizationRate(schedule, classrooms),
      conflictCount: conflicts.length,
      generationTime,
      algorithm: coloringResult.algorithm,
    };

    return {
      id: `timetable-${Date.now()}`,
      schedule,
      conflicts,
      stats,
    };
  }

  /**
   * Map graph coloring colors to actual time slots
   */
  private static mapColorsToSchedule(
    timetableGraph: any,
    coloring: Map<string, number>,
    timeSlots: string[],
    faculty: any[],
    classrooms: any[],
    sections: any[],
    subjects: any[]
  ): any[] {
    const schedule: any[] = [];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

    // Map each colored edge to a schedule entry
    for (const edge of timetableGraph.edges) {
      const timeSlotIndex = coloring.get(edge.source) || 0;
      const dayIndex = Math.floor(timeSlotIndex / timeSlots.length);
      const slotIndex = timeSlotIndex % timeSlots.length;

      if (dayIndex < days.length && slotIndex < timeSlots.length) {
        const [startTime, endTime] = timeSlots[slotIndex].split('-');

        schedule.push({
          id: edge.id,
          day: days[dayIndex],
          startTime,
          endTime,
          faculty: this.extractIdFromVertex(edge.source),
          subject: edge.subject,
          classroom: this.extractIdFromVertex(edge.constraints?.classroomId),
          section: this.extractIdFromVertex(edge.target),
        });
      }
    }

    return schedule;
  }

  /**
   * Extract ID from vertex identifier string
   */
  private static extractIdFromVertex(vertexId: string): string {
    if (!vertexId) return '';
    return vertexId.split('-').pop() || '';
  }

  /**
   * Calculate classroom utilization rate
   */
  private static calculateUtilizationRate(
    schedule: any[],
    classrooms: any[]
  ): number {
    const totalClassroomSlots = classrooms.length * 5 * 7; // 5 days, 7 slots per day
    const occupiedSlots = new Set(schedule.map((s) => `${s.classroom}-${s.day}-${s.startTime}`))
      .size;
    return (occupiedSlots / totalClassroomSlots) * 100;
  }

  /**
   * Validate generated timetable
   */
  static validateTimetable(timetable: GeneratedTimetable): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (timetable.conflicts.length > 0) {
      errors.push(
        `Timetable contains ${timetable.conflicts.length} conflicts`
      );
    }

    if (timetable.schedule.length === 0) {
      errors.push('Timetable is empty');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Get timetable report
   */
  static generateReport(timetable: GeneratedTimetable) {
    return {
      timetableId: timetable.id,
      summary: {
        totalClasses: timetable.schedule.length,
        totalConflicts: timetable.stats.conflictCount,
        generationTime: `${timetable.stats.generationTime.toFixed(2)}ms`,
        utilizationRate: `${timetable.stats.utilizationRate.toFixed(2)}%`,
      },
      algorithm: timetable.stats.algorithm,
      isValid: timetable.stats.conflictCount === 0,
    };
  }
}
