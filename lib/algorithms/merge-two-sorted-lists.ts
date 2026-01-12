import { Algorithm, AlgorithmStep } from "@/lib/types";

const mergeTwoListsCode = `class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function mergeTwoLists(
  list1: ListNode | null,
  list2: ListNode | null
): ListNode | null {
  // Create dummy node to simplify edge cases
  const dummy = new ListNode(0);
  let current = dummy;

  // Merge until one list is exhausted
  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }
    current = current.next;
  }

  // Attach remaining nodes
  current.next = list1 !== null ? list1 : list2;

  return dummy.next;
}`;

interface MergeTwoListsInput {
  list1: number[];
  list2: number[];
}

class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}

function arrayToList(arr: number[]): ListNode | null {
  if (arr.length === 0) return null;
  const dummy = new ListNode(0);
  let current = dummy;
  for (const val of arr) {
    current.next = new ListNode(val);
    current = current.next;
  }
  return dummy.next;
}

function linkedListToVisualization(
  head: ListNode | null,
  currentPointer: ListNode | null = null,
): Array<{ value: number; next: boolean }> {
  const nodes: Array<{ value: number; next: boolean }> = [];
  let current = head;

  while (current !== null) {
    nodes.push({
      value: current.val,
      next: current.next !== null,
    });
    current = current.next;
  }

  return nodes;
}

function findNodeIndex(head: ListNode | null, target: ListNode | null): number {
  if (target === null) return -1;
  let current = head;
  let index = 0;

  while (current !== null) {
    if (current === target) return index;
    current = current.next;
    index++;
  }

  return -1;
}

function executeMergeTwoLists(input: MergeTwoListsInput): AlgorithmStep[] {
  const { list1: list1Arr, list2: list2Arr } = input;
  const steps: AlgorithmStep[] = [];

  let list1 = arrayToList(list1Arr);
  let list2 = arrayToList(list2Arr);

  // Keep original heads for tracking
  const originalList1 = list1;
  const originalList2 = list2;

  // Step 1: Initialize - show both input lists
  steps.push({
    line: 15,
    description: "Two sorted linked lists to merge",
    state: {
      currentLine: 15,
      description: "Two sorted linked lists to merge",
      action: "initialize",
      linkedLists: [
        {
          name: "list1",
          nodes: linkedListToVisualization(list1),
          highlights: [],
          pointers: list1
            ? [{ index: 0, label: "list1", color: "#3b82f6" }]
            : [],
        },
        {
          name: "list2",
          nodes: linkedListToVisualization(list2),
          highlights: [],
          pointers: list2
            ? [{ index: 0, label: "list2", color: "#ef4444" }]
            : [],
        },
      ],
      variables: [],
    },
  });

  // Step 2: Create dummy node
  const dummy = new ListNode(0);
  let current = dummy;

  steps.push({
    line: 16,
    description: "Create dummy node to simplify edge cases",
    state: {
      currentLine: 16,
      description: "Create dummy node to simplify edge cases",
      action: "initialize",
      linkedLists: [
        {
          name: "list1",
          nodes: linkedListToVisualization(list1),
          highlights: [],
          pointers: list1
            ? [{ index: 0, label: "list1", color: "#3b82f6" }]
            : [],
        },
        {
          name: "list2",
          nodes: linkedListToVisualization(list2),
          highlights: [],
          pointers: list2
            ? [{ index: 0, label: "list2", color: "#ef4444" }]
            : [],
        },
        {
          name: "result",
          nodes: [{ value: 0, next: false }],
          highlights: [],
          pointers: [{ index: 0, label: "current", color: "#10b981" }],
        },
      ],
      variables: [{ name: "dummy.val", value: 0, highlight: true }],
    },
  });

  // Merge loop
  while (list1 !== null && list2 !== null) {
    // Compare values
    steps.push({
      line: 20,
      description: `Compare: list1.val (${list1.val}) vs list2.val (${list2.val})`,
      state: {
        currentLine: 20,
        description: `Compare: list1.val (${list1.val}) vs list2.val (${list2.val})`,
        action: "compare",
        linkedLists: [
          {
            name: "list1",
            nodes: linkedListToVisualization(originalList1),
            highlights: [findNodeIndex(originalList1, list1)],
            pointers: [
              {
                index: findNodeIndex(originalList1, list1),
                label: "list1",
                color: "#3b82f6",
              },
            ],
          },
          {
            name: "list2",
            nodes: linkedListToVisualization(originalList2),
            highlights: [findNodeIndex(originalList2, list2)],
            pointers: [
              {
                index: findNodeIndex(originalList2, list2),
                label: "list2",
                color: "#ef4444",
              },
            ],
          },
          {
            name: "result",
            nodes: linkedListToVisualization(dummy),
            highlights: [],
            pointers: [
              {
                index: findNodeIndex(dummy, current),
                label: "current",
                color: "#10b981",
              },
            ],
          },
        ],
        variables: [
          { name: "list1.val", value: list1.val, highlight: true },
          { name: "list2.val", value: list2.val, highlight: true },
        ],
      },
    });

    if (list1.val <= list2.val) {
      // Append list1 node
      current.next = list1;
      const appendedNode = list1;

      steps.push({
        line: 22,
        description: `list1.val (${list1.val}) ≤ list2.val (${list2.val}), append node with value ${list1.val}`,
        state: {
          currentLine: 22,
          description: `list1.val (${list1.val}) ≤ list2.val (${list2.val}), append node with value ${list1.val}`,
          action: "assign",
          linkedLists: [
            {
              name: "list1",
              nodes: linkedListToVisualization(originalList1),
              highlights: [findNodeIndex(originalList1, list1)],
              pointers: [
                {
                  index: findNodeIndex(originalList1, list1),
                  label: "list1",
                  color: "#3b82f6",
                },
              ],
            },
            {
              name: "list2",
              nodes: linkedListToVisualization(originalList2),
              highlights: [],
              pointers: [
                {
                  index: findNodeIndex(originalList2, list2),
                  label: "list2",
                  color: "#ef4444",
                },
              ],
            },
            {
              name: "result",
              nodes: linkedListToVisualization(dummy),
              highlights: [findNodeIndex(dummy, appendedNode)],
              pointers: [
                {
                  index: findNodeIndex(dummy, current),
                  label: "current",
                  color: "#10b981",
                },
              ],
            },
          ],
          variables: [{ name: "appended", value: list1.val, highlight: true }],
        },
      });

      list1 = list1.next;

      steps.push({
        line: 23,
        description: `Move list1 pointer forward`,
        state: {
          currentLine: 23,
          description: `Move list1 pointer forward`,
          action: "increment",
          linkedLists: [
            {
              name: "list1",
              nodes: linkedListToVisualization(originalList1),
              highlights: [],
              pointers: list1
                ? [
                    {
                      index: findNodeIndex(originalList1, list1),
                      label: "list1",
                      color: "#3b82f6",
                    },
                  ]
                : [],
            },
            {
              name: "list2",
              nodes: linkedListToVisualization(originalList2),
              highlights: [],
              pointers: [
                {
                  index: findNodeIndex(originalList2, list2),
                  label: "list2",
                  color: "#ef4444",
                },
              ],
            },
            {
              name: "result",
              nodes: linkedListToVisualization(dummy),
              highlights: [],
              pointers: [
                {
                  index: findNodeIndex(dummy, current),
                  label: "current",
                  color: "#10b981",
                },
              ],
            },
          ],
          variables: [],
        },
      });
    } else {
      // Append list2 node
      current.next = list2;
      const appendedNode = list2;

      steps.push({
        line: 24,
        description: `list2.val (${list2.val}) < list1.val (${list1.val}), append node with value ${list2.val}`,
        state: {
          currentLine: 24,
          description: `list2.val (${list2.val}) < list1.val (${list1.val}), append node with value ${list2.val}`,
          action: "assign",
          linkedLists: [
            {
              name: "list1",
              nodes: linkedListToVisualization(originalList1),
              highlights: [],
              pointers: [
                {
                  index: findNodeIndex(originalList1, list1),
                  label: "list1",
                  color: "#3b82f6",
                },
              ],
            },
            {
              name: "list2",
              nodes: linkedListToVisualization(originalList2),
              highlights: [findNodeIndex(originalList2, list2)],
              pointers: [
                {
                  index: findNodeIndex(originalList2, list2),
                  label: "list2",
                  color: "#ef4444",
                },
              ],
            },
            {
              name: "result",
              nodes: linkedListToVisualization(dummy),
              highlights: [findNodeIndex(dummy, appendedNode)],
              pointers: [
                {
                  index: findNodeIndex(dummy, current),
                  label: "current",
                  color: "#10b981",
                },
              ],
            },
          ],
          variables: [{ name: "appended", value: list2.val, highlight: true }],
        },
      });

      list2 = list2.next;

      steps.push({
        line: 25,
        description: `Move list2 pointer forward`,
        state: {
          currentLine: 25,
          description: `Move list2 pointer forward`,
          action: "increment",
          linkedLists: [
            {
              name: "list1",
              nodes: linkedListToVisualization(originalList1),
              highlights: [],
              pointers: [
                {
                  index: findNodeIndex(originalList1, list1),
                  label: "list1",
                  color: "#3b82f6",
                },
              ],
            },
            {
              name: "list2",
              nodes: linkedListToVisualization(originalList2),
              highlights: [],
              pointers: list2
                ? [
                    {
                      index: findNodeIndex(originalList2, list2),
                      label: "list2",
                      color: "#ef4444",
                    },
                  ]
                : [],
            },
            {
              name: "result",
              nodes: linkedListToVisualization(dummy),
              highlights: [],
              pointers: [
                {
                  index: findNodeIndex(dummy, current),
                  label: "current",
                  color: "#10b981",
                },
              ],
            },
          ],
          variables: [],
        },
      });
    }

    current = current.next!;

    steps.push({
      line: 28,
      description: `Move current pointer forward`,
      state: {
        currentLine: 28,
        description: `Move current pointer forward`,
        action: "increment",
        linkedLists: [
          {
            name: "list1",
            nodes: linkedListToVisualization(originalList1),
            highlights: [],
            pointers: list1
              ? [
                  {
                    index: findNodeIndex(originalList1, list1),
                    label: "list1",
                    color: "#3b82f6",
                  },
                ]
              : [],
          },
          {
            name: "list2",
            nodes: linkedListToVisualization(originalList2),
            highlights: [],
            pointers: list2
              ? [
                  {
                    index: findNodeIndex(originalList2, list2),
                    label: "list2",
                    color: "#ef4444",
                  },
                ]
              : [],
          },
          {
            name: "result",
            nodes: linkedListToVisualization(dummy),
            highlights: [],
            pointers: [
              {
                index: findNodeIndex(dummy, current),
                label: "current",
                color: "#10b981",
              },
            ],
          },
        ],
        variables: [],
      },
    });
  }

  // Attach remaining nodes
  const remaining = list1 !== null ? list1 : list2;
  const remainingLabel = list1 !== null ? "list1" : "list2";
  const remainingOriginal = list1 !== null ? originalList1 : originalList2;

  if (remaining !== null) {
    steps.push({
      line: 32,
      description: `One list exhausted. Attach remaining nodes from ${remainingLabel}`,
      state: {
        currentLine: 32,
        description: `One list exhausted. Attach remaining nodes from ${remainingLabel}`,
        action: "assign",
        linkedLists: [
          {
            name: "list1",
            nodes: linkedListToVisualization(originalList1),
            highlights: [],
            pointers: list1
              ? [
                  {
                    index: findNodeIndex(originalList1, list1),
                    label: "list1",
                    color: "#3b82f6",
                  },
                ]
              : [],
          },
          {
            name: "list2",
            nodes: linkedListToVisualization(originalList2),
            highlights: [],
            pointers: list2
              ? [
                  {
                    index: findNodeIndex(originalList2, list2),
                    label: "list2",
                    color: "#ef4444",
                  },
                ]
              : [],
          },
          {
            name: "result",
            nodes: linkedListToVisualization(dummy),
            highlights: [],
            pointers: [
              {
                index: findNodeIndex(dummy, current),
                label: "current",
                color: "#10b981",
              },
            ],
          },
        ],
        variables: [
          {
            name: "remaining",
            value: remainingLabel,
            highlight: true,
          },
        ],
      },
    });

    current.next = remaining;

    steps.push({
      line: 32,
      description: `Attached remaining nodes from ${remainingLabel}`,
      state: {
        currentLine: 32,
        description: `Attached remaining nodes from ${remainingLabel}`,
        action: "assign",
        linkedLists: [
          {
            name: "list1",
            nodes: linkedListToVisualization(originalList1),
            highlights: [],
            pointers: [],
          },
          {
            name: "list2",
            nodes: linkedListToVisualization(originalList2),
            highlights: [],
            pointers: [],
          },
          {
            name: "result",
            nodes: linkedListToVisualization(dummy),
            highlights: [],
            pointers: [],
          },
        ],
        variables: [],
      },
    });
  }

  // Return result (skip dummy node)
  steps.push({
    line: 33,
    description: `Return merged list (dummy.next)`,
    state: {
      currentLine: 33,
      description: `Return merged list (dummy.next)`,
      action: "return",
      linkedLists: [
        {
          name: "result (without dummy)",
          nodes: linkedListToVisualization(dummy.next),
          highlights: [],
          pointers: [],
        },
      ],
      variables: [],
    },
  });

  return steps;
}

export const mergeTwoSortedLists: Algorithm = {
  id: "merge-two-sorted-lists",
  title: "Merge Two Sorted Lists",
  difficulty: "easy",
  category: ["Linked List", "Recursion"],
  solutions: [
    {
      id: "iterative",
      name: "Iterative Approach",
      description: "Use dummy node and two pointers to merge lists",
      code: mergeTwoListsCode,
      execute: executeMergeTwoLists,
    },
  ],
  defaultInput: {
    list1: [1, 2, 4],
    list2: [1, 3, 4],
  },
  inputConfig: {
    fields: [
      {
        name: "list1",
        type: "array",
        placeholder: "1,2,4",
      },
      {
        name: "list2",
        type: "array",
        placeholder: "1,3,4",
      },
    ],
  },
};
