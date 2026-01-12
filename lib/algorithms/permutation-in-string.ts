import { Algorithm, AlgorithmStep } from '@/lib/types';
import { permutationCode2, executePermutation2 } from './permutation-in-string-solution2';

const permutationCode = `function checkInclusion(s1: string, s2: string): boolean {
  if (s1.length > s2.length) return false;

  const s1Map = new Map<string, number>();
  const windowMap = new Map<string, number>();

  // Build frequency map for s1
  for (const char of s1) {
    s1Map.set(char, (s1Map.get(char) || 0) + 1);
  }

  let matches = 0;
  const required = s1Map.size;

  // Initialize first window
  for (let i = 0; i < s1.length; i++) {
    const char = s2[i];
    windowMap.set(char, (windowMap.get(char) || 0) + 1);

    if (s1Map.has(char) && windowMap.get(char) === s1Map.get(char)) {
      matches++;
    }
  }

  if (matches === required) return true;

  // Slide window
  for (let i = s1.length; i < s2.length; i++) {
    // Add new character
    const newChar = s2[i];
    windowMap.set(newChar, (windowMap.get(newChar) || 0) + 1);

    if (s1Map.has(newChar) && windowMap.get(newChar) === s1Map.get(newChar)) {
      matches++;
    } else if (s1Map.has(newChar) && windowMap.get(newChar) === s1Map.get(newChar)! + 1) {
      matches--;
    }

    // Remove old character
    const oldChar = s2[i - s1.length];
    if (s1Map.has(oldChar) && windowMap.get(oldChar) === s1Map.get(oldChar)) {
      matches--;
    } else if (s1Map.has(oldChar) && windowMap.get(oldChar) === s1Map.get(oldChar)! + 1) {
      matches++;
    }

    windowMap.set(oldChar, windowMap.get(oldChar)! - 1);

    if (matches === required) return true;
  }

  return false;
}`;

interface PermutationInput {
  s1: string;
  s2: string;
}

function executePermutation(input: PermutationInput): AlgorithmStep[] {
  const { s1, s2 } = input;
  const steps: AlgorithmStep[] = [];

  if (s1.length > s2.length) {
    steps.push({
      line: 2,
      description: 's1 is longer than s2, no permutation possible',
      state: {
        currentLine: 2,
        description: 's1 is longer than s2, no permutation possible',
        action: 'return',
        arrays: [
          { name: 's1', values: s1.split('') },
          { name: 's2', values: s2.split('') },
        ],
        maps: [],
        variables: [{ name: 'result', value: false, highlight: true }],
      },
    });
    return steps;
  }

  const s1Map = new Map<string, number>();
  const windowMap = new Map<string, number>();

  // Initialize
  steps.push({
    line: 4,
    description: 'Initialize frequency maps',
    state: {
      currentLine: 4,
      description: 'Initialize frequency maps for s1 and sliding window',
      action: 'initialize',
      arrays: [
        { name: 's1', values: s1.split('') },
        { name: 's2', values: s2.split('') },
      ],
      maps: [
        { name: 's1Map', entries: [] },
        { name: 'windowMap', entries: [] },
      ],
      variables: [],
    },
  });

  // Build s1 frequency map
  for (let i = 0; i < s1.length; i++) {
    const char = s1[i];
    s1Map.set(char, (s1Map.get(char) || 0) + 1);

    steps.push({
      line: 9,
      description: `Add '${char}' to s1Map`,
      state: {
        currentLine: 9,
        description: `Building s1 frequency map: add '${char}'`,
        action: 'updateMap',
        arrays: [
          { name: 's1', values: s1.split(''), highlights: [i] },
          { name: 's2', values: s2.split('') },
        ],
        maps: [
          { name: 's1Map', entries: Array.from(s1Map.entries()), highlights: [char] },
          { name: 'windowMap', entries: [] },
        ],
        variables: [],
      },
    });
  }

  let matches = 0;
  const required = s1Map.size;

  steps.push({
    line: 12,
    description: `Need ${required} character matches`,
    state: {
      currentLine: 12,
      description: `Initialized: need ${required} unique characters to match`,
      action: 'initialize',
      arrays: [
        { name: 's1', values: s1.split('') },
        { name: 's2', values: s2.split('') },
      ],
      maps: [
        { name: 's1Map', entries: Array.from(s1Map.entries()) },
        { name: 'windowMap', entries: [] },
      ],
      variables: [
        { name: 'matches', value: 0 },
        { name: 'required', value: required, highlight: true },
      ],
    },
  });

  // Initialize first window
  for (let i = 0; i < s1.length; i++) {
    const char = s2[i];
    const prevCount = windowMap.get(char) || 0;
    windowMap.set(char, prevCount + 1);
    const newCount = windowMap.get(char)!;

    const prevMatches = matches;
    const inS1Map = s1Map.has(char);
    const s1Count = s1Map.get(char);
    const isMatch = inS1Map && newCount === s1Count;

    if (isMatch) {
      matches++;
    }

    steps.push({
      line: 17,
      description: `Add '${char}' (count: ${prevCount} → ${newCount}), matches: ${prevMatches} → ${matches}`,
      state: {
        currentLine: 17,
        description: `Building initial window: add '${char}' at position ${i}`,
        action: 'updateMap',
        arrays: [
          { name: 's1', values: s1.split('') },
          {
            name: 's2',
            values: s2.split(''),
            highlights: Array.from({ length: i + 1 }, (_, idx) => idx),
            pointers: [
              { index: 0, label: 'start', color: '#10b981' },
              { index: i, label: 'end', color: '#3b82f6' },
            ],
          },
        ],
        maps: [
          { name: 's1Map', entries: Array.from(s1Map.entries()) },
          { name: 'windowMap', entries: Array.from(windowMap.entries()), highlights: [char] },
        ],
        variables: [
          { name: 'i', value: i },
          { name: 'char', value: `'${char}'`, highlight: true },
          { name: 'charCount', value: newCount, highlight: true },
          { name: 'isMatch', value: isMatch, highlight: isMatch },
          { name: 'matches', value: matches, highlight: matches !== prevMatches },
          { name: 'required', value: required },
        ],
      },
    });
  }

  // Check if first window matches
  steps.push({
    line: 25,
    description: `Check first window: matches (${matches}) ${matches === required ? '===' : '!=='} required (${required})`,
    state: {
      currentLine: 25,
      description: `Checking if first window contains permutation`,
      action: 'compare',
      arrays: [
        { name: 's1', values: s1.split('') },
        {
          name: 's2',
          values: s2.split(''),
          highlights: Array.from({ length: s1.length }, (_, i) => i),
          pointers: [
            { index: 0, label: 'start', color: '#10b981' },
            { index: s1.length - 1, label: 'end', color: '#3b82f6' },
          ],
        },
      ],
      maps: [
        { name: 's1Map', entries: Array.from(s1Map.entries()) },
        { name: 'windowMap', entries: Array.from(windowMap.entries()) },
      ],
      variables: [
        { name: 'matches', value: matches, highlight: true },
        { name: 'required', value: required, highlight: true },
        { name: 'foundMatch', value: matches === required, highlight: matches === required },
      ],
    },
  });

  if (matches === required) {
    steps.push({
      line: 26,
      description: `Found permutation! matches (${matches}) === required (${required})`,
      state: {
        currentLine: 26,
        description: 'Found a permutation in the first window',
        action: 'return',
        arrays: [
          { name: 's1', values: s1.split(''), highlights: s1.split('').map((_, i) => i) },
          {
            name: 's2',
            values: s2.split(''),
            highlights: Array.from({ length: s1.length }, (_, i) => i),
            pointers: [
              { index: 0, label: 'match', color: '#10b981' },
            ],
          },
        ],
        maps: [
          { name: 's1Map', entries: Array.from(s1Map.entries()) },
          { name: 'windowMap', entries: Array.from(windowMap.entries()) },
        ],
        variables: [
          { name: 'result', value: true, highlight: true },
        ],
      },
    });
    return steps;
  }

  // Slide window
  for (let i = s1.length; i < s2.length; i++) {
    const windowStart = i - s1.length + 1;
    const windowEnd = i;

    steps.push({
      line: 28,
      description: `Slide to position ${i}, window: [${windowStart}, ${windowEnd}]`,
      state: {
        currentLine: 28,
        description: `Sliding window to position ${i}`,
        action: 'highlight',
        arrays: [
          { name: 's1', values: s1.split('') },
          {
            name: 's2',
            values: s2.split(''),
            highlights: Array.from({ length: s1.length }, (_, idx) => windowStart - 1 + idx),
            pointers: [
              { index: windowStart - 1, label: 'old start', color: '#ef4444' },
              { index: windowEnd, label: 'new end', color: '#3b82f6' },
            ],
          },
        ],
        maps: [
          { name: 's1Map', entries: Array.from(s1Map.entries()) },
          { name: 'windowMap', entries: Array.from(windowMap.entries()) },
        ],
        variables: [
          { name: 'i', value: i, highlight: true },
          { name: 'windowStart', value: windowStart, highlight: true },
          { name: 'windowEnd', value: windowEnd, highlight: true },
          { name: 'matches', value: matches },
          { name: 'required', value: required },
        ],
      },
    });

    // Add new character
    const newChar = s2[i];
    const prevNewCharCount = windowMap.get(newChar) || 0;
    const prevMatchesBeforeAdd = matches;
    windowMap.set(newChar, prevNewCharCount + 1);
    const newCharCount = windowMap.get(newChar)!;

    const newCharInS1 = s1Map.has(newChar);
    const s1NewCharCount = s1Map.get(newChar);
    const nowMatches = newCharInS1 && newCharCount === s1NewCharCount;
    const wasMatching = newCharInS1 && prevNewCharCount === s1NewCharCount;

    if (nowMatches && !wasMatching) {
      matches++;
    } else if (wasMatching && !nowMatches) {
      matches--;
    }

    steps.push({
      line: 32,
      description: `Add '${newChar}' (${prevNewCharCount} → ${newCharCount}), matches: ${prevMatchesBeforeAdd} → ${matches}`,
      state: {
        currentLine: 32,
        description: `Slide window: add '${newChar}' at position ${i}`,
        action: 'updateMap',
        arrays: [
          { name: 's1', values: s1.split('') },
          {
            name: 's2',
            values: s2.split(''),
            highlights: Array.from({ length: s1.length + 1 }, (_, idx) => windowStart - 1 + idx),
            pointers: [
              { index: windowStart - 1, label: 'removing', color: '#ef4444' },
              { index: windowEnd, label: 'adding', color: '#3b82f6' },
            ],
          },
        ],
        maps: [
          { name: 's1Map', entries: Array.from(s1Map.entries()) },
          { name: 'windowMap', entries: Array.from(windowMap.entries()), highlights: [newChar] },
        ],
        variables: [
          { name: 'windowStart', value: windowStart },
          { name: 'windowEnd', value: windowEnd },
          { name: 'newChar', value: `'${newChar}'`, highlight: true },
          { name: 'newCharCount', value: newCharCount, highlight: true },
          { name: 'nowMatches', value: nowMatches, highlight: nowMatches },
          { name: 'matches', value: matches, highlight: matches !== prevMatchesBeforeAdd },
          { name: 'required', value: required },
        ],
      },
    });

    // Remove old character
    const oldChar = s2[i - s1.length];
    const prevOldCharCount = windowMap.get(oldChar)!;
    const prevMatchesBeforeRemove = matches;

    const oldCharInS1 = s1Map.has(oldChar);
    const s1OldCharCount = s1Map.get(oldChar);
    const wasMatchingOld = oldCharInS1 && prevOldCharCount === s1OldCharCount;

    if (wasMatchingOld) {
      matches--;
    } else if (oldCharInS1 && prevOldCharCount === s1OldCharCount! + 1) {
      matches++;
    }

    windowMap.set(oldChar, prevOldCharCount - 1);
    if (windowMap.get(oldChar) === 0) {
      windowMap.delete(oldChar);
    }

    const newOldCharCount = windowMap.get(oldChar) || 0;
    const nowMatchesOld = oldCharInS1 && newOldCharCount === s1OldCharCount;

    steps.push({
      line: 47,
      description: `Remove '${oldChar}' (${prevOldCharCount} → ${newOldCharCount}), matches: ${prevMatchesBeforeRemove} → ${matches}`,
      state: {
        currentLine: 47,
        description: `Slide window: remove '${oldChar}' from position ${i - s1.length}`,
        action: 'updateMap',
        arrays: [
          { name: 's1', values: s1.split('') },
          {
            name: 's2',
            values: s2.split(''),
            highlights: Array.from({ length: s1.length }, (_, idx) => windowStart + idx),
            pointers: [
              { index: windowStart, label: 'start', color: '#10b981' },
              { index: windowEnd, label: 'end', color: '#3b82f6' },
            ],
          },
        ],
        maps: [
          { name: 's1Map', entries: Array.from(s1Map.entries()) },
          { name: 'windowMap', entries: Array.from(windowMap.entries()), highlights: newOldCharCount > 0 ? [oldChar] : [] },
        ],
        variables: [
          { name: 'windowStart', value: windowStart },
          { name: 'windowEnd', value: windowEnd },
          { name: 'oldChar', value: `'${oldChar}'`, highlight: true },
          { name: 'oldCharCount', value: newOldCharCount, highlight: true },
          { name: 'nowMatchesOld', value: nowMatchesOld, highlight: nowMatchesOld },
          { name: 'matches', value: matches, highlight: matches !== prevMatchesBeforeRemove },
          { name: 'required', value: required },
        ],
      },
    });

    // Check for match
    steps.push({
      line: 50,
      description: `Check: matches (${matches}) ${matches === required ? '===' : '!=='} required (${required})`,
      state: {
        currentLine: 50,
        description: `Checking if window contains permutation`,
        action: 'compare',
        arrays: [
          { name: 's1', values: s1.split('') },
          {
            name: 's2',
            values: s2.split(''),
            highlights: Array.from({ length: s1.length }, (_, idx) => windowStart + idx),
            pointers: [
              { index: windowStart, label: 'start', color: '#10b981' },
              { index: windowEnd, label: 'end', color: '#3b82f6' },
            ],
          },
        ],
        maps: [
          { name: 's1Map', entries: Array.from(s1Map.entries()) },
          { name: 'windowMap', entries: Array.from(windowMap.entries()) },
        ],
        variables: [
          { name: 'matches', value: matches, highlight: true },
          { name: 'required', value: required, highlight: true },
          { name: 'foundMatch', value: matches === required, highlight: matches === required },
        ],
      },
    });

    if (matches === required) {
      steps.push({
        line: 51,
        description: `Found permutation! matches (${matches}) === required (${required})`,
        state: {
          currentLine: 51,
          description: 'Found a permutation in the current window',
          action: 'return',
          arrays: [
            { name: 's1', values: s1.split(''), highlights: s1.split('').map((_, idx) => idx) },
            {
              name: 's2',
              values: s2.split(''),
              highlights: Array.from({ length: s1.length }, (_, idx) => windowStart + idx),
              pointers: [
                { index: windowStart, label: 'match', color: '#10b981' },
              ],
            },
          ],
          maps: [
            { name: 's1Map', entries: Array.from(s1Map.entries()) },
            { name: 'windowMap', entries: Array.from(windowMap.entries()) },
          ],
          variables: [
            { name: 'result', value: true, highlight: true },
          ],
        },
      });
      return steps;
    }
  }

  // No match found
  steps.push({
    line: 56,
    description: 'No permutation found in s2',
    state: {
      currentLine: 56,
      description: 'Checked all windows, no permutation found',
      action: 'return',
      arrays: [
        { name: 's1', values: s1.split('') },
        { name: 's2', values: s2.split('') },
      ],
      maps: [
        { name: 's1Map', entries: Array.from(s1Map.entries()) },
        { name: 'windowMap', entries: Array.from(windowMap.entries()) },
      ],
      variables: [
        { name: 'matches', value: matches },
        { name: 'required', value: required },
        { name: 'result', value: false, highlight: true },
      ],
    },
  });

  return steps;
}

export const permutationInString: Algorithm = {
  id: 'permutation-in-string',
  title: 'Permutation in String',
  difficulty: 'medium',
  category: ['String', 'Sliding Window', 'Hash Table'],
  solutions: [
    {
      id: 'frequency-map-comparison',
      name: 'Frequency Map Comparison',
      description: 'Compare character frequency maps in sliding window',
      code: permutationCode,
      execute: executePermutation,
    },
    {
      id: 'satisfied-count',
      name: 'Satisfied Count',
      description: 'Track number of satisfied character requirements',
      code: permutationCode2,
      execute: executePermutation2,
    },
  ],
  defaultInput: {
    s1: 'ab',
    s2: 'eidbaooo',
  },
  inputConfig: {
    fields: [
      {
        name: 's1',
        type: 'string',
        placeholder: 'ab',
      },
      {
        name: 's2',
        type: 'string',
        placeholder: 'eidbaooo',
      },
    ],
  },
};
