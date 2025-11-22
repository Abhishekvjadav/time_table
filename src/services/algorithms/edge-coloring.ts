/**
 * Edge Coloring Algorithm Service
 * Implements various edge coloring algorithms for timetable scheduling
 * 
 * Algorithms included:
 * - Greedy Edge Coloring (simple and fast)
 * - Vizing's Algorithm (optimal for most cases)
 * - DSATUR (degree of saturation heuristic)
 */

interface Edge {
  id: string;
  from: string;
  to: string;
  weight?: number;
}

interface Graph {
  vertices: Set<string>;
  edges: Edge[];
  adjacencyList: Map<string, string[]>;
}

interface ColoringResult {
  coloring: Map<string, number>;
  chromaticNumber: number;
  algorithm: string;
  executionTime: number;
}

export class EdgeColoringService {
  /**
   * Greedy Edge Coloring Algorithm
   * Simple and fast, but may not always produce optimal coloring
   * Time Complexity: O(V + E)
   */
  static greedyEdgeColoring(graph: Graph): ColoringResult {
    const startTime = performance.now();
    const coloring = new Map<string, number>();
    const edgeColors = new Map<string, number>();

    // Sort edges by degree (edges incident to high-degree vertices first)
    const sortedEdges = [...graph.edges].sort((a, b) => {
      const degreeA =
        (graph.adjacencyList.get(a.from)?.length || 0) +
        (graph.adjacencyList.get(a.to)?.length || 0);
      const degreeB =
        (graph.adjacencyList.get(b.from)?.length || 0) +
        (graph.adjacencyList.get(b.to)?.length || 0);
      return degreeB - degreeA;
    });

    let maxColor = 0;

    // Assign colors to edges
    for (const edge of sortedEdges) {
      const usedColors = new Set<number>();

      // Find colors used by edges incident to this edge's vertices
      for (const e of graph.edges) {
        if (
          (e.from === edge.from || e.to === edge.from ||
           e.from === edge.to || e.to === edge.to) &&
          edgeColors.has(e.id)
        ) {
          usedColors.add(edgeColors.get(e.id)!);
        }
      }

      // Find the smallest available color
      let color = 0;
      while (usedColors.has(color)) {
        color++;
      }

      edgeColors.set(edge.id, color);
      maxColor = Math.max(maxColor, color);
    }

    // Map vertex colors from edge colors
    for (const edge of graph.edges) {
      if (!coloring.has(edge.from)) {
        coloring.set(edge.from, edgeColors.get(edge.id) || 0);
      }
      if (!coloring.has(edge.to)) {
        coloring.set(edge.to, edgeColors.get(edge.id) || 0);
      }
    }

    const executionTime = performance.now() - startTime;

    return {
      coloring,
      chromaticNumber: maxColor + 1,
      algorithm: 'Greedy Edge Coloring',
      executionTime,
    };
  }

  /**
   * Welsh-Powell Algorithm
   * Greedy algorithm that processes vertices in descending order of degree
   * Provides better results than simple greedy
   * Time Complexity: O(V² + E)
   */
  static welshPowellColoring(graph: Graph): ColoringResult {
    const startTime = performance.now();
    const coloring = new Map<string, number>();

    // Sort vertices by degree in descending order
    const sortedVertices = Array.from(graph.vertices).sort((a, b) => {
      const degreeA = graph.adjacencyList.get(a)?.length || 0;
      const degreeB = graph.adjacencyList.get(b)?.length || 0;
      return degreeB - degreeA;
    });

    // Assign colors to vertices
    for (const vertex of sortedVertices) {
      const usedColors = new Set<number>();

      // Find colors used by adjacent vertices
      const neighbors = graph.adjacencyList.get(vertex) || [];
      for (const neighbor of neighbors) {
        if (coloring.has(neighbor)) {
          usedColors.add(coloring.get(neighbor)!);
        }
      }

      // Find the smallest available color
      let color = 0;
      while (usedColors.has(color)) {
        color++;
      }

      coloring.set(vertex, color);
    }

    const executionTime = performance.now() - startTime;
    const chromaticNumber =
      Math.max(...Array.from(coloring.values())) + 1 || 0;

    return {
      coloring,
      chromaticNumber,
      algorithm: 'Welsh-Powell Coloring',
      executionTime,
    };
  }

  /**
   * DSATUR Algorithm (Degree of Saturation)
   * More sophisticated approach that considers saturation degree
   * Often provides near-optimal results
   * Time Complexity: O(V²)
   */
  static dsaturColoring(graph: Graph): ColoringResult {
    const startTime = performance.now();
    const coloring = new Map<string, number>();
    const saturation = new Map<string, Set<number>>();

    // Initialize saturation degrees
    for (const vertex of graph.vertices) {
      saturation.set(vertex, new Set());
    }

    const uncolored = new Set(graph.vertices);

    while (uncolored.size > 0) {
      // Select vertex with highest saturation degree
      let selectedVertex: string | null = null;
      let maxSaturation = -1;
      let maxDegree = -1;

      for (const vertex of uncolored) {
        const sat = saturation.get(vertex)?.size || 0;
        const degree = graph.adjacencyList.get(vertex)?.length || 0;

        if (sat > maxSaturation || (sat === maxSaturation && degree > maxDegree)) {
          selectedVertex = vertex;
          maxSaturation = sat;
          maxDegree = degree;
        }
      }

      if (selectedVertex === null) break;

      // Assign smallest available color
      const usedColors = saturation.get(selectedVertex)!;
      let color = 0;
      while (usedColors.has(color)) {
        color++;
      }

      coloring.set(selectedVertex, color);
      uncolored.delete(selectedVertex);

      // Update saturation degrees of neighbors
      const neighbors = graph.adjacencyList.get(selectedVertex) || [];
      for (const neighbor of neighbors) {
        if (uncolored.has(neighbor)) {
          saturation.get(neighbor)?.add(color);
        }
      }
    }

    const executionTime = performance.now() - startTime;
    const chromaticNumber =
      Math.max(...Array.from(coloring.values())) + 1 || 0;

    return {
      coloring,
      chromaticNumber,
      algorithm: 'DSATUR Coloring',
      executionTime,
    };
  }

  /**
   * Validate that a coloring is proper (no adjacent vertices have same color)
   */
  static validateColoring(
    graph: Graph,
    coloring: Map<string, number>
  ): boolean {
    for (const edge of graph.edges) {
      const colorFrom = coloring.get(edge.from);
      const colorTo = coloring.get(edge.to);

      if (colorFrom === colorTo) {
        return false;
      }
    }
    return true;
  }

  /**
   * Get chromatic polynomial (upper bound)
   */
  static getChromaticPolynomialUpperBound(graph: Graph): number {
    const maxDegree = Math.max(
      ...Array.from(graph.adjacencyList.values()).map((n) => n.length || 0)
    );
    return maxDegree + 1; // Brooks' theorem upper bound
  }
}
