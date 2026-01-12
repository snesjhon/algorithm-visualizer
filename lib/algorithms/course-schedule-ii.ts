import { Algorithm, AlgorithmStep } from "@/lib/types";

const courseScheduleIICode = `function findOrder(
  numCourses: number,
  prerequisites: number[][]
): number[] {
  // Build adjacency list and in-degree array
  const graph: Map<number, number[]> = new Map();
  const inDegree: number[] = new Array(numCourses).fill(0);

  for (let i = 0; i < numCourses; i++) {
    graph.set(i, []);
  }

  for (const [course, prereq] of prerequisites) {
    graph.get(prereq)!.push(course);
    inDegree[course]++;
  }

  // Initialize queue with courses having no prerequisites
  const queue: number[] = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) {
      queue.push(i);
    }
  }

  const result: number[] = [];

  // Process courses using BFS (Kahn's Algorithm)
  while (queue.length > 0) {
    const course = queue.shift()!;
    result.push(course);

    // Reduce in-degree for neighbors
    for (const neighbor of graph.get(course)!) {
      inDegree[neighbor]--;
      if (inDegree[neighbor] === 0) {
        queue.push(neighbor);
      }
    }
  }

  // Check if all courses were processed
  return result.length === numCourses ? result : [];
}`;

interface CourseScheduleIIInput {
  numCourses: number;
  prerequisites: string; // Format: "[[1,0],[2,0],[3,1],[3,2]]"
}

function parsePrerequisites(prereqStr: string): number[][] {
  try {
    return JSON.parse(prereqStr);
  } catch {
    return [];
  }
}

function executeCourseScheduleII(
  input: CourseScheduleIIInput
): AlgorithmStep[] {
  const { numCourses } = input;
  const prerequisites = parsePrerequisites(input.prerequisites);
  const steps: AlgorithmStep[] = [];

  // Build graph and in-degree
  const graph: Map<number, number[]> = new Map();
  const inDegree: number[] = new Array(numCourses).fill(0);

  for (let i = 0; i < numCourses; i++) {
    graph.set(i, []);
  }

  // Show initial state
  steps.push({
    line: 1,
    description: `Initialize graph with ${numCourses} courses`,
    state: {
      currentLine: 1,
      description: `Initialize graph with ${numCourses} courses`,
      action: "initialize",
      graphs: [
        {
          name: "Course Dependency Graph",
          nodes: Array.from({ length: numCourses }, (_, i) => ({
            id: i,
            label: `${i}`,
          })),
          edges: [],
          highlightedNodes: [],
        },
      ],
      arrays: [
        {
          name: "in-degree",
          values: inDegree,
          highlights: [],
        },
      ],
      variables: [{ name: "numCourses", value: numCourses }],
    },
  });

  // Build graph edges
  const edges: Array<{ from: number; to: number }> = [];

  for (const [course, prereq] of prerequisites) {
    graph.get(prereq)!.push(course);
    inDegree[course]++;
    edges.push({ from: prereq, to: course });

    steps.push({
      line: 12,
      description: `Add edge: ${prereq} → ${course} (must take ${prereq} before ${course})`,
      state: {
        currentLine: 12,
        description: `Add edge: ${prereq} → ${course} (must take ${prereq} before ${course})`,
        action: "assign",
        graphs: [
          {
            name: "Course Dependency Graph",
            nodes: Array.from({ length: numCourses }, (_, i) => ({
              id: i,
              label: `${i}`,
            })),
            edges: edges,
            highlightedNodes: [prereq, course],
            highlightedEdges: [{ from: prereq, to: course }],
          },
        ],
        arrays: [
          {
            name: "in-degree",
            values: [...inDegree],
            highlights: [course],
          },
        ],
        variables: [
          { name: "course", value: course, highlight: true },
          { name: "prereq", value: prereq, highlight: true },
        ],
      },
    });
  }

  // Initialize queue with courses having in-degree 0
  const queue: number[] = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) {
      queue.push(i);
    }
  }

  steps.push({
    line: 17,
    description: `Find courses with no prerequisites (in-degree = 0): [${queue.join(", ")}]`,
    state: {
      currentLine: 17,
      description: `Find courses with no prerequisites (in-degree = 0): [${queue.join(", ")}]`,
      action: "initialize",
      graphs: [
        {
          name: "Course Dependency Graph",
          nodes: Array.from({ length: numCourses }, (_, i) => ({
            id: i,
            label: `${i}`,
          })),
          edges: edges,
          highlightedNodes: queue,
        },
      ],
      arrays: [
        {
          name: "in-degree",
          values: [...inDegree],
          highlights: queue,
        },
        {
          name: "result",
          values: [],
          highlights: [],
        },
      ],
      queues: [
        {
          name: "queue",
          items: [...queue],
          highlights: [],
        },
      ],
      variables: [],
    },
  });

  const result: number[] = [];

  // Process queue (Kahn's Algorithm)
  while (queue.length > 0) {
    const course = queue.shift()!;

    steps.push({
      line: 27,
      description: `Dequeue course ${course} from queue`,
      state: {
        currentLine: 27,
        description: `Dequeue course ${course} from queue`,
        action: "decrement",
        graphs: [
          {
            name: "Course Dependency Graph",
            nodes: Array.from({ length: numCourses }, (_, i) => ({
              id: i,
              label: `${i}`,
            })),
            edges: edges,
            highlightedNodes: [course],
          },
        ],
        arrays: [
          {
            name: "in-degree",
            values: [...inDegree],
            highlights: [],
          },
          {
            name: "result",
            values: [...result],
            highlights: [],
          },
        ],
        queues: [
          {
            name: "queue",
            items: [...queue],
            highlights: [],
          },
        ],
        variables: [{ name: "current", value: course, highlight: true }],
      },
    });

    result.push(course);

    steps.push({
      line: 28,
      description: `Add course ${course} to result`,
      state: {
        currentLine: 28,
        description: `Add course ${course} to result`,
        action: "assign",
        graphs: [
          {
            name: "Course Dependency Graph",
            nodes: Array.from({ length: numCourses }, (_, i) => ({
              id: i,
              label: `${i}`,
            })),
            edges: edges,
            highlightedNodes: [course],
          },
        ],
        arrays: [
          {
            name: "in-degree",
            values: [...inDegree],
            highlights: [],
          },
          {
            name: "result",
            values: [...result],
            highlights: [result.length - 1],
          },
        ],
        queues: [
          {
            name: "queue",
            items: [...queue],
            highlights: [],
          },
        ],
        variables: [],
      },
    });

    // Process neighbors
    const neighbors = graph.get(course)!;
    for (const neighbor of neighbors) {
      steps.push({
        line: 31,
        description: `Course ${course} is prerequisite for ${neighbor}, decrease in-degree[${neighbor}]`,
        state: {
          currentLine: 31,
          description: `Course ${course} is prerequisite for ${neighbor}, decrease in-degree[${neighbor}]`,
          action: "decrement",
          graphs: [
            {
              name: "Course Dependency Graph",
              nodes: Array.from({ length: numCourses }, (_, i) => ({
                id: i,
                label: `${i}`,
              })),
              edges: edges,
              highlightedNodes: [course, neighbor],
              highlightedEdges: [{ from: course, to: neighbor }],
            },
          ],
          arrays: [
            {
              name: "in-degree",
              values: [...inDegree],
              highlights: [neighbor],
            },
            {
              name: "result",
              values: [...result],
              highlights: [],
            },
          ],
          queues: [
            {
              name: "queue",
              items: [...queue],
              highlights: [],
            },
          ],
          variables: [
            { name: "neighbor", value: neighbor, highlight: true },
            { name: "in-degree[neighbor]", value: inDegree[neighbor] },
          ],
        },
      });

      inDegree[neighbor]--;

      steps.push({
        line: 32,
        description: `in-degree[${neighbor}] = ${inDegree[neighbor]}`,
        state: {
          currentLine: 32,
          description: `in-degree[${neighbor}] = ${inDegree[neighbor]}`,
          action: "assign",
          graphs: [
            {
              name: "Course Dependency Graph",
              nodes: Array.from({ length: numCourses }, (_, i) => ({
                id: i,
                label: `${i}`,
              })),
              edges: edges,
              highlightedNodes: [neighbor],
            },
          ],
          arrays: [
            {
              name: "in-degree",
              values: [...inDegree],
              highlights: [neighbor],
            },
            {
              name: "result",
              values: [...result],
              highlights: [],
            },
          ],
          queues: [
            {
              name: "queue",
              items: [...queue],
              highlights: [],
            },
          ],
          variables: [
            { name: "in-degree[neighbor]", value: inDegree[neighbor], highlight: true },
          ],
        },
      });

      if (inDegree[neighbor] === 0) {
        queue.push(neighbor);

        steps.push({
          line: 33,
          description: `in-degree[${neighbor}] = 0, add course ${neighbor} to queue`,
          state: {
            currentLine: 33,
            description: `in-degree[${neighbor}] = 0, add course ${neighbor} to queue`,
            action: "increment",
            graphs: [
              {
                name: "Course Dependency Graph",
                nodes: Array.from({ length: numCourses }, (_, i) => ({
                  id: i,
                  label: `${i}`,
                })),
                edges: edges,
                highlightedNodes: [neighbor],
              },
            ],
            arrays: [
              {
                name: "in-degree",
                values: [...inDegree],
                highlights: [neighbor],
              },
              {
                name: "result",
                values: [...result],
                highlights: [],
              },
            ],
            queues: [
              {
                name: "queue",
                items: [...queue],
                highlights: [queue.length - 1],
              },
            ],
            variables: [],
          },
        });
      }
    }
  }

  // Final result
  const isValid = result.length === numCourses;

  steps.push({
    line: 40,
    description: isValid
      ? `All ${numCourses} courses processed. Valid course order found!`
      : `Only ${result.length}/${numCourses} courses processed. Cycle detected - impossible to complete all courses.`,
    state: {
      currentLine: 40,
      description: isValid
        ? `All ${numCourses} courses processed. Valid course order found!`
        : `Only ${result.length}/${numCourses} courses processed. Cycle detected - impossible to complete all courses.`,
      action: "return",
      graphs: [
        {
          name: "Course Dependency Graph",
          nodes: Array.from({ length: numCourses }, (_, i) => ({
            id: i,
            label: `${i}`,
          })),
          edges: edges,
          highlightedNodes: isValid ? result : [],
        },
      ],
      arrays: [
        {
          name: "result",
          values: isValid ? result : [],
          highlights: isValid ? Array.from({ length: result.length }, (_, i) => i) : [],
        },
      ],
      variables: [
        {
          name: "valid",
          value: isValid ? "true" : "false",
          highlight: true,
        },
      ],
    },
  });

  return steps;
}

export const courseScheduleII: Algorithm = {
  id: "course-schedule-ii",
  title: "Course Schedule II",
  difficulty: "medium",
  category: ["Graph", "Topological Sort", "BFS"],
  solutions: [
    {
      id: "kahns-algorithm",
      name: "Kahn's Algorithm (BFS)",
      description: "Topological sort using in-degree and queue",
      code: courseScheduleIICode,
      execute: executeCourseScheduleII,
    },
  ],
  defaultInput: {
    numCourses: 4,
    prerequisites: "[[1,0],[2,0],[3,1],[3,2]]",
  },
  inputConfig: {
    fields: [
      {
        name: "numCourses",
        type: "number",
        placeholder: "4",
      },
      {
        name: "prerequisites",
        type: "string",
        placeholder: "[[1,0],[2,0],[3,1],[3,2]]",
      },
    ],
  },
};
