import { Algorithm, AlgorithmStep } from "@/lib/types";

const twoSumCode = `function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement)!, i];
    }

    map.set(nums[i], i);
  }

  return [];
}`;

interface TwoSumInput {
  nums: number[];
  target: number;
}

function executeTwoSum(input: TwoSumInput): AlgorithmStep[] {
  const { nums, target } = input;
  const steps: AlgorithmStep[] = [];
  const map = new Map<number, number>();

  // Step 1: Initialize
  steps.push({
    line: 2,
    description: "Initialize empty hash map to store numbers and their indices",
    state: {
      currentLine: 2,
      description:
        "Initialize empty hash map to store numbers and their indices",
      action: "initialize",
      arrays: [
        {
          name: `nums (target = ${target})`,
          values: nums,
          highlights: [],
        },
      ],
      maps: [
        {
          name: "map",
          entries: [],
        },
      ],
      variables: [],
    },
  });

  // Step 2: Start loop
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    // Highlight current number
    steps.push({
      line: 4,
      description: `Examining nums[${i}] = ${nums[i]}`,
      state: {
        currentLine: 4,
        description: `Examining nums[${i}] = ${nums[i]}`,
        action: "highlight",
        arrays: [
          {
            name: `nums (target = ${target})`,
            values: nums,
            highlights: [i],
            pointers: [{ index: i, label: "i", color: "#3b82f6" }],
          },
        ],
        maps: [
          {
            name: "map",
            entries: Array.from(map.entries()),
          },
        ],
        variables: [{ name: "i", value: i, highlight: true }],
      },
    });

    // Calculate complement
    steps.push({
      line: 5,
      description: `Calculate complement: ${target} - ${nums[i]} = ${complement}`,
      state: {
        currentLine: 5,
        description: `Calculate complement: ${target} - ${nums[i]} = ${complement}`,
        action: "assign",
        arrays: [
          {
            name: `nums (target = ${target})`,
            values: nums,
            highlights: [i],
            pointers: [{ index: i, label: "i", color: "#3b82f6" }],
          },
        ],
        maps: [
          {
            name: "map",
            entries: Array.from(map.entries()),
          },
        ],
        variables: [
          { name: "i", value: i },
          { name: "complement", value: complement, highlight: true },
        ],
      },
    });

    // Check if complement exists in map
    if (map.has(complement)) {
      const complementIndex = map.get(complement)!;
      steps.push({
        line: 7,
        description: `Found! complement ${complement} exists at index ${complementIndex}`,
        state: {
          currentLine: 7,
          description: `Found! complement ${complement} exists at index ${complementIndex}`,
          action: "return",
          arrays: [
            {
              name: `nums (target = ${target})`,
              values: nums,
              highlights: [complementIndex, i],
              pointers: [
                { index: complementIndex, label: "found", color: "#10b981" },
                { index: i, label: "i", color: "#3b82f6" },
              ],
            },
          ],
          maps: [
            {
              name: "map",
              entries: Array.from(map.entries()),
              highlights: [complement],
            },
          ],
          variables: [
            {
              name: "result",
              value: `[${complementIndex}, ${i}]`,
              highlight: true,
            },
          ],
        },
      });

      // Return step
      steps.push({
        line: 8,
        description: `Return indices [${complementIndex}, ${i}]`,
        state: {
          currentLine: 8,
          description: `Return indices [${complementIndex}, ${i}]`,
          action: "return",
          arrays: [
            {
              name: `nums (target = ${target})`,
              values: nums,
              highlights: [complementIndex, i],
              pointers: [
                { index: complementIndex, label: "found", color: "#10b981" },
                { index: i, label: "i", color: "#3b82f6" },
              ],
            },
          ],
          maps: [
            {
              name: "map",
              entries: Array.from(map.entries()),
            },
          ],
          variables: [
            {
              name: "result",
              value: `[${complementIndex}, ${i}]`,
              highlight: true,
            },
          ],
        },
      });
      break;
    } else {
      // Complement not found, add to map
      steps.push({
        line: 7,
        description: `Complement ${complement} not found in map`,
        state: {
          currentLine: 7,
          description: `Complement ${complement} not found in map`,
          action: "compare",
          arrays: [
            {
              name: `nums (target = ${target})`,
              values: nums,
              highlights: [i],
              pointers: [{ index: i, label: "i", color: "#3b82f6" }],
            },
          ],
          maps: [
            {
              name: "map",
              entries: Array.from(map.entries()),
            },
          ],
          variables: [
            { name: "i", value: i },
            { name: "complement", value: complement },
          ],
        },
      });

      map.set(nums[i], i);

      steps.push({
        line: 11,
        description: `Add nums[${i}] = ${nums[i]} to map at index ${i}`,
        state: {
          currentLine: 10,
          description: `Add nums[${i}] = ${nums[i]} to map at index ${i}`,
          action: "updateMap",
          arrays: [
            {
              name: `nums (target = ${target})`,
              values: nums,
              highlights: [i],
              pointers: [{ index: i, label: "i", color: "#3b82f6" }],
            },
          ],
          maps: [
            {
              name: "map",
              entries: Array.from(map.entries()),
              highlights: [nums[i]],
            },
          ],
          variables: [{ name: "i", value: i }],
        },
      });
    }
  }

  return steps;
}

export const twoSum: Algorithm = {
  id: "two-sum",
  title: "Two Sum",
  difficulty: "easy",
  category: ["Array", "Hash Table"],
  solutions: [
    {
      id: "hash-map",
      name: "Hash Map",
      description: "Single pass with hash map",
      code: twoSumCode,
      execute: executeTwoSum,
    },
  ],
  defaultInput: {
    nums: [2, 7, 11, 15],
    target: 9,
  },
  inputConfig: {
    fields: [
      {
        name: "nums",
        type: "array",
        placeholder: "2,7,11,15",
      },
      {
        name: "target",
        type: "number",
        placeholder: "9",
      },
    ],
  },
};
