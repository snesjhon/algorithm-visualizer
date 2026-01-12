import { AlgorithmStep } from '@/lib/types';

export const permutationCode2 = `function checkInclusion(s1: string, s2: string): boolean {
  const need = new Map();
  for (const item of s1) {
    if (need.has(item)) {
      need.set(item, need.get(item) + 1);
    } else {
      need.set(item, 1);
    }
  }

  let start = 0;
  let satisfied = 0;
  const check = new Map();

  const isValid = (char?: string, amt?: number) =>
    need.has(char) && need.get(char) === amt;

  for (let end = 0; end < s2.length; end++) {
    const current = s2.at(end);
    const previousVal = check.get(current) ?? 0;

    if (check.has(current)) {
      check.set(current, check.get(current) + 1);
    } else {
      check.set(current, 1);
    }

    const currentVal = check.get(current);
    const currentlyValid = isValid(current, currentVal);
    const previouslyValid = isValid(current, previousVal);

    if (!previouslyValid && currentlyValid) {
      satisfied++;
    } else if (previouslyValid && !currentlyValid) {
      satisfied--;
    }

    const window_length = end - start + 1;
    if (window_length === s1.length) {
      if (satisfied === need.size) {
        return true;
      }

      const current_start = s2.at(start);
      const previous_start_val = check.get(current_start) ?? 0;

      if (check.has(current_start)) {
        check.set(current_start, check.get(current_start) - 1);
      }
      if (check.get(current_start) === 0) {
        check.delete(current_start);
      }

      const current_start_val = check.get(current_start) ?? 0;

      const previously_start_Valid = isValid(current_start, previous_start_val);
      const currently_start_Valid = isValid(current_start, current_start_val);

      if (!previously_start_Valid && currently_start_Valid) {
        satisfied++;
      } else if (previously_start_Valid && !currently_start_Valid) {
        satisfied--;
      }

      start++;
    }
  }

  return false;
}`;

interface PermutationInput {
  s1: string;
  s2: string;
}

export function executePermutation2(input: PermutationInput): AlgorithmStep[] {
  const { s1, s2 } = input;
  const steps: AlgorithmStep[] = [];

  const need = new Map<string, number>();
  const check = new Map<string, number>();

  // Build need map
  steps.push({
    line: 2,
    description: 'Initialize need map',
    state: {
      currentLine: 2,
      description: 'Create frequency map for s1 characters',
      action: 'initialize',
      arrays: [
        { name: 's1', values: s1.split('') },
        { name: 's2', values: s2.split('') },
      ],
      maps: [
        { name: 'need', entries: [] },
        { name: 'check', entries: [] },
      ],
      variables: [],
    },
  });

  for (let i = 0; i < s1.length; i++) {
    const item = s1[i];
    const wasPresent = need.has(item);
    if (need.has(item)) {
      need.set(item, need.get(item)! + 1);
    } else {
      need.set(item, 1);
    }

    steps.push({
      line: wasPresent ? 5 : 7,
      description: `Add '${item}' to need map (count: ${need.get(item)})`,
      state: {
        currentLine: wasPresent ? 5 : 7,
        description: `Building need map: ${wasPresent ? 'increment count' : 'add new entry'} for '${item}'`,
        action: 'updateMap',
        arrays: [
          { name: 's1', values: s1.split(''), highlights: [i] },
          { name: 's2', values: s2.split('') },
        ],
        maps: [
          { name: 'need', entries: Array.from(need.entries()), highlights: [item] },
          { name: 'check', entries: [] },
        ],
        variables: [],
      },
    });
  }

  let start = 0;
  let satisfied = 0;

  const isValid = (char?: string, amt?: number) =>
    char !== undefined && need.has(char) && need.get(char) === amt;

  steps.push({
    line: 11,
    description: `Initialize sliding window: start=0, satisfied=0, required=${need.size}`,
    state: {
      currentLine: 11,
      description: `Start sliding window, need to satisfy ${need.size} unique characters`,
      action: 'initialize',
      arrays: [
        { name: 's1', values: s1.split('') },
        { name: 's2', values: s2.split('') },
      ],
      maps: [
        { name: 'need', entries: Array.from(need.entries()) },
        { name: 'check', entries: [] },
      ],
      variables: [
        { name: 'start', value: 0 },
        { name: 'satisfied', value: 0 },
        { name: 'required', value: need.size },
      ],
    },
  });

  for (let end = 0; end < s2.length; end++) {
    const current = s2.at(end)!;
    const previousVal = check.get(current) ?? 0;

    steps.push({
      line: 19,
      description: `At position ${end}: current = '${current}', previousVal = ${previousVal}`,
      state: {
        currentLine: 19,
        description: `Examining character '${current}' at position ${end}`,
        action: 'highlight',
        arrays: [
          { name: 's1', values: s1.split('') },
          {
            name: 's2',
            values: s2.split(''),
            highlights: [end],
            pointers: [
              { index: start, label: 'start', color: '#10b981' },
              { index: end, label: 'end', color: '#3b82f6' },
            ],
          },
        ],
        maps: [
          { name: 'need', entries: Array.from(need.entries()) },
          { name: 'check', entries: Array.from(check.entries()) },
        ],
        variables: [
          { name: 'start', value: start },
          { name: 'end', value: end, highlight: true },
          { name: 'current', value: `'${current}'`, highlight: true },
          { name: 'previousVal', value: previousVal, highlight: true },
          { name: 'satisfied', value: satisfied },
          { name: 'required', value: need.size },
        ],
      },
    });

    // Add current to check
    if (check.has(current)) {
      check.set(current, check.get(current)! + 1);
    } else {
      check.set(current, 1);
    }

    const currentVal = check.get(current)!;
    const currentlyValid = isValid(current, currentVal);
    const previouslyValid = isValid(current, previousVal);

    steps.push({
      line: previousVal === 0 ? 25 : 23,
      description: `Added '${current}' to check map: count ${previousVal} → ${currentVal}`,
      state: {
        currentLine: previousVal === 0 ? 25 : 23,
        description: `Update check map: ${previousVal === 0 ? 'add new entry' : 'increment count'} for '${current}'`,
        action: 'updateMap',
        arrays: [
          { name: 's1', values: s1.split('') },
          {
            name: 's2',
            values: s2.split(''),
            highlights: Array.from({ length: end - start + 1 }, (_, i) => start + i),
            pointers: [
              { index: start, label: 'start', color: '#10b981' },
              { index: end, label: 'end', color: '#3b82f6' },
            ],
          },
        ],
        maps: [
          { name: 'need', entries: Array.from(need.entries()) },
          { name: 'check', entries: Array.from(check.entries()), highlights: [current] },
        ],
        variables: [
          { name: 'start', value: start },
          { name: 'end', value: end },
          { name: 'current', value: `'${current}'` },
          { name: 'currentVal', value: currentVal, highlight: true },
          { name: 'previouslyValid', value: previouslyValid },
          { name: 'currentlyValid', value: currentlyValid, highlight: true },
          { name: 'satisfied', value: satisfied },
        ],
      },
    });

    const prevSatisfied = satisfied;
    if (!previouslyValid && currentlyValid) {
      satisfied++;
    } else if (previouslyValid && !currentlyValid) {
      satisfied--;
    }

    if (satisfied !== prevSatisfied) {
      steps.push({
        line: satisfied > prevSatisfied ? 33 : 35,
        description: `Validity changed → satisfied updated: ${prevSatisfied} → ${satisfied}`,
        state: {
          currentLine: satisfied > prevSatisfied ? 33 : 35,
          description: `Update satisfied count: '${current}' ${previouslyValid ? 'was valid, now invalid' : 'was invalid, now valid'}`,
          action: 'assign',
          arrays: [
            { name: 's1', values: s1.split('') },
            {
              name: 's2',
              values: s2.split(''),
              highlights: Array.from({ length: end - start + 1 }, (_, i) => start + i),
              pointers: [
                { index: start, label: 'start', color: '#10b981' },
                { index: end, label: 'end', color: '#3b82f6' },
              ],
            },
          ],
          maps: [
            { name: 'need', entries: Array.from(need.entries()) },
            { name: 'check', entries: Array.from(check.entries()) },
          ],
          variables: [
            { name: 'start', value: start },
            { name: 'end', value: end },
            { name: 'satisfied', value: satisfied, highlight: true },
            { name: 'required', value: need.size },
          ],
        },
      });
    }

    const window_length = end - start + 1;

    steps.push({
      line: 38,
      description: `Calculate window_length = ${window_length}, target size = ${s1.length}`,
      state: {
        currentLine: 38,
        description: `Check window size: ${window_length} ${window_length === s1.length ? '===' : '!=='} ${s1.length}`,
        action: 'compare',
        arrays: [
          { name: 's1', values: s1.split('') },
          {
            name: 's2',
            values: s2.split(''),
            highlights: Array.from({ length: window_length }, (_, i) => start + i),
            pointers: [
              { index: start, label: 'start', color: '#10b981' },
              { index: end, label: 'end', color: '#3b82f6' },
            ],
          },
        ],
        maps: [
          { name: 'need', entries: Array.from(need.entries()) },
          { name: 'check', entries: Array.from(check.entries()) },
        ],
        variables: [
          { name: 'start', value: start },
          { name: 'end', value: end },
          { name: 'window_length', value: window_length, highlight: true },
          { name: 'satisfied', value: satisfied },
          { name: 'required', value: need.size },
        ],
      },
    });

    if (window_length === s1.length) {
      if (satisfied === need.size) {
        steps.push({
          line: 41,
          description: `Found permutation! satisfied (${satisfied}) === required (${need.size})`,
          state: {
            currentLine: 41,
            description: 'Found a valid permutation in current window',
            action: 'return',
            arrays: [
              { name: 's1', values: s1.split(''), highlights: s1.split('').map((_, i) => i) },
              {
                name: 's2',
                values: s2.split(''),
                highlights: Array.from({ length: s1.length }, (_, i) => start + i),
                pointers: [{ index: start, label: 'match', color: '#10b981' }],
              },
            ],
            maps: [
              { name: 'need', entries: Array.from(need.entries()) },
              { name: 'check', entries: Array.from(check.entries()) },
            ],
            variables: [
              { name: 'result', value: true, highlight: true },
            ],
          },
        });
        return steps;
      }

      // Shrink window
      const current_start = s2.at(start)!;
      const previous_start_val = check.get(current_start) ?? 0;

      steps.push({
        line: 44,
        description: `Window at target size but not satisfied. Will remove '${current_start}' from start (count: ${previous_start_val})`,
        state: {
          currentLine: 44,
          description: `Preparing to shrink window: remove '${current_start}' at position ${start}`,
          action: 'highlight',
          arrays: [
            { name: 's1', values: s1.split('') },
            {
              name: 's2',
              values: s2.split(''),
              highlights: Array.from({ length: s1.length }, (_, i) => start + i),
              pointers: [
                { index: start, label: 'removing', color: '#ef4444' },
                { index: end, label: 'end', color: '#3b82f6' },
              ],
            },
          ],
          maps: [
            { name: 'need', entries: Array.from(need.entries()) },
            { name: 'check', entries: Array.from(check.entries()) },
          ],
          variables: [
            { name: 'start', value: start },
            { name: 'current_start', value: `'${current_start}'`, highlight: true },
            { name: 'previous_start_val', value: previous_start_val, highlight: true },
            { name: 'satisfied', value: satisfied },
          ],
        },
      });

      if (check.has(current_start)) {
        check.set(current_start, check.get(current_start)! - 1);
      }
      if (check.get(current_start) === 0) {
        check.delete(current_start);
      }

      const current_start_val = check.get(current_start) ?? 0;

      const previously_start_Valid = isValid(current_start, previous_start_val);
      const currently_start_Valid = isValid(current_start, current_start_val);

      steps.push({
        line: current_start_val === 0 ? 51 : 48,
        description: `Removed '${current_start}' from check: ${previous_start_val} → ${current_start_val}`,
        state: {
          currentLine: current_start_val === 0 ? 51 : 48,
          description: `Update check map: ${current_start_val === 0 ? 'delete' : 'decrement count for'} '${current_start}'${current_start_val === 0 ? ' from map' : ''}`,
          action: 'updateMap',
          arrays: [
            { name: 's1', values: s1.split('') },
            {
              name: 's2',
              values: s2.split(''),
              highlights: Array.from({ length: s1.length }, (_, i) => start + i),
              pointers: [
                { index: start, label: 'removing', color: '#ef4444' },
                { index: end, label: 'end', color: '#3b82f6' },
              ],
            },
          ],
          maps: [
            { name: 'need', entries: Array.from(need.entries()) },
            { name: 'check', entries: Array.from(check.entries()), highlights: current_start_val > 0 ? [current_start] : [] },
          ],
          variables: [
            { name: 'current_start', value: `'${current_start}'` },
            { name: 'current_start_val', value: current_start_val, highlight: true },
            { name: 'previously_start_Valid', value: previously_start_Valid },
            { name: 'currently_start_Valid', value: currently_start_Valid, highlight: true },
            { name: 'satisfied', value: satisfied },
          ],
        },
      });

      const prevSatisfied2 = satisfied;
      if (!previously_start_Valid && currently_start_Valid) {
        satisfied++;
      } else if (previously_start_Valid && !currently_start_Valid) {
        satisfied--;
      }

      if (satisfied !== prevSatisfied2) {
        steps.push({
          line: satisfied > prevSatisfied2 ? 60 : 62,
          description: `Validity changed after removing '${current_start}' → satisfied: ${prevSatisfied2} → ${satisfied}`,
          state: {
            currentLine: satisfied > prevSatisfied2 ? 60 : 62,
            description: `Update satisfied count: '${current_start}' ${previously_start_Valid ? 'was valid, now invalid' : 'was invalid, now valid'}`,
            action: 'assign',
            arrays: [
              { name: 's1', values: s1.split('') },
              {
                name: 's2',
                values: s2.split(''),
                highlights: Array.from({ length: s1.length }, (_, i) => start + i),
                pointers: [
                  { index: start, label: 'removing', color: '#ef4444' },
                  { index: end, label: 'end', color: '#3b82f6' },
                ],
              },
            ],
            maps: [
              { name: 'need', entries: Array.from(need.entries()) },
              { name: 'check', entries: Array.from(check.entries()) },
            ],
            variables: [
              { name: 'current_start', value: `'${current_start}'` },
              { name: 'previously_start_Valid', value: previously_start_Valid },
              { name: 'currently_start_Valid', value: currently_start_Valid },
              { name: 'satisfied', value: satisfied, highlight: true },
              { name: 'required', value: need.size },
            ],
          },
        });
      }

      start++;

      steps.push({
        line: 65,
        description: `Increment start pointer: ${start - 1} → ${start}`,
        state: {
          currentLine: 65,
          description: `Window shrunk: start moved to position ${start}`,
          action: 'assign',
          arrays: [
            { name: 's1', values: s1.split('') },
            {
              name: 's2',
              values: s2.split(''),
              highlights: Array.from({ length: s1.length }, (_, i) => start + i),
              pointers: [
                { index: start, label: 'start', color: '#10b981' },
                { index: end, label: 'end', color: '#3b82f6' },
              ],
            },
          ],
          maps: [
            { name: 'need', entries: Array.from(need.entries()) },
            { name: 'check', entries: Array.from(check.entries()) },
          ],
          variables: [
            { name: 'start', value: start, highlight: true },
            { name: 'end', value: end },
            { name: 'satisfied', value: satisfied, highlight: satisfied !== prevSatisfied2 },
            { name: 'required', value: need.size },
          ],
        },
      });
    }
  }

  steps.push({
    line: 69,
    description: 'No permutation found in s2',
    state: {
      currentLine: 69,
      description: 'Checked all possible windows, no permutation found',
      action: 'return',
      arrays: [
        { name: 's1', values: s1.split('') },
        { name: 's2', values: s2.split('') },
      ],
      maps: [
        { name: 'need', entries: Array.from(need.entries()) },
        { name: 'check', entries: Array.from(check.entries()) },
      ],
      variables: [
        { name: 'satisfied', value: satisfied },
        { name: 'required', value: need.size },
        { name: 'result', value: false, highlight: true },
      ],
    },
  });

  return steps;
}
