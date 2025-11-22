/**
 * Graph Construction Service
 * Converts scheduling problem data into graph representation
 * Uses edge coloring approach where vertices are resources and edges are classes
 */

export interface GraphVertex {
  id: string;
  type: 'faculty' | 'classroom' | 'section' | 'timeslot';
  label: string;
  metadata?: Record<string, any>;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  weight?: number;
  subject?: string;
  constraints?: Record<string, any>;
}

export interface TimetableGraph {
  vertices: Map<string, GraphVertex>;
  edges: GraphEdge[];
  adjacencyList: Map<string, string[]>;
}

export class GraphConstructionService {
  /**
   * Build a graph from scheduling data
   * Resources (faculty, classrooms, sections) become vertices
   * Required classes become edges
   */
  static buildSchedulingGraph(
    faculty: any[],
    classrooms: any[],
    sections: any[],
    subjects: any[]
  ): TimetableGraph {
    const vertices = new Map<string, GraphVertex>();
    const edges: GraphEdge[] = [];
    const adjacencyList = new Map<string, string[]>();

    // Add faculty vertices
    for (const fac of faculty) {
      const vertexId = `faculty-${fac.id}`;
      vertices.set(vertexId, {
        id: vertexId,
        type: 'faculty',
        label: fac.name,
        metadata: {
          email: fac.email,
          department: fac.department,
          maxHours: fac.maxHoursPerWeek,
        },
      });
      adjacencyList.set(vertexId, []);
    }

    // Add classroom vertices
    for (const classroom of classrooms) {
      const vertexId = `classroom-${classroom.id}`;
      vertices.set(vertexId, {
        id: vertexId,
        type: 'classroom',
        label: classroom.code,
        metadata: {
          capacity: classroom.capacity,
          floor: classroom.floor,
          hasProjector: classroom.hasProjector,
          hasLabEquipment: classroom.hasLabEquipment,
        },
      });
      adjacencyList.set(vertexId, []);
    }

    // Add section vertices
    for (const section of sections) {
      const vertexId = `section-${section.id}`;
      vertices.set(vertexId, {
        id: vertexId,
        type: 'section',
        label: section.code,
        metadata: {
          department: section.department,
          semester: section.semester,
          studentCount: section.studentCount,
        },
      });
      adjacencyList.set(vertexId, []);
    }

    // Create edges (classes) connecting resources
    for (const subject of subjects) {
      for (const facultyId of subject.faculty || []) {
        for (const sectionId of subject.sections || []) {
          // Find a suitable classroom
          const suitableClassroom = classrooms.find(
            (c) => c.capacity >= (sections.find((s) => s.id === sectionId)?.studentCount || 0)
          );

          if (suitableClassroom) {
            const edgeId = `edge-${subject.id}-${facultyId}-${sectionId}`;
            const sourceId = `faculty-${facultyId}`;
            const targetId = `section-${sectionId}`;

            edges.push({
              id: edgeId,
              source: sourceId,
              target: targetId,
              subject: subject.code,
              constraints: {
                classroomId: `classroom-${suitableClassroom.id}`,
                credits: subject.credits,
              },
            });

            // Update adjacency list
            adjacencyList.get(sourceId)?.push(targetId);
            adjacencyList.get(targetId)?.push(sourceId);
          }
        }
      }
    }

    return {
      vertices,
      edges,
      adjacencyList,
    };
  }

  /**
   * Add constraints to the graph
   */
  static addConstraints(
    graph: TimetableGraph,
    constraints: Array<{
      type: string;
      source: string;
      target: string;
      rule: any;
    }>
  ): TimetableGraph {
    for (const constraint of constraints) {
      const edge = graph.edges.find(
        (e) => e.source === constraint.source && e.target === constraint.target
      );

      if (edge) {
        edge.constraints = {
          ...edge.constraints,
          [constraint.type]: constraint.rule,
        };
      }
    }

    return graph;
  }

  /**
   * Get graph statistics
   */
  static getGraphStatistics(graph: TimetableGraph) {
    const vertexStats = {
      total: graph.vertices.size,
      byType: {
        faculty: Array.from(graph.vertices.values()).filter(
          (v) => v.type === 'faculty'
        ).length,
        classroom: Array.from(graph.vertices.values()).filter(
          (v) => v.type === 'classroom'
        ).length,
        section: Array.from(graph.vertices.values()).filter(
          (v) => v.type === 'section'
        ).length,
      },
    };

    const edgeStats = {
      total: graph.edges.length,
    };

    const degreeStats = Array.from(graph.adjacencyList.values()).map(
      (neighbors) => neighbors.length
    );

    return {
      vertices: vertexStats,
      edges: edgeStats,
      density: (graph.edges.length * 2) / (graph.vertices.size * (graph.vertices.size - 1)),
      maxDegree: Math.max(...degreeStats, 0),
      minDegree: Math.min(...degreeStats, 0),
      averageDegree:
        degreeStats.reduce((a, b) => a + b, 0) / (degreeStats.length || 1),
    };
  }

  /**
   * Check if graph is connected
   */
  static isConnected(graph: TimetableGraph): boolean {
    if (graph.vertices.size === 0) return true;

    const visited = new Set<string>();
    const queue: string[] = [];

    const startVertex = graph.vertices.keys().next().value;
    if (!startVertex) return false;
    
    queue.push(startVertex);
    visited.add(startVertex);

    while (queue.length > 0) {
      const current = queue.shift();
      if (!current) continue;
      
      const neighbors = graph.adjacencyList.get(current) || [];

      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return visited.size === graph.vertices.size;
  }

  /**
   * Export graph to JSON format for visualization
   */
  static exportToJSON(graph: TimetableGraph) {
    return {
      nodes: Array.from(graph.vertices.values()).map((v) => ({
        id: v.id,
        label: v.label,
        type: v.type,
        ...v.metadata,
      })),
      edges: graph.edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        subject: e.subject,
      })),
      metadata: {
        vertexCount: graph.vertices.size,
        edgeCount: graph.edges.length,
        isConnected: this.isConnected(graph),
      },
    };
  }
}
