import { Algorithm } from '@/lib/types';
import { twoSum } from './two-sum';
import { permutationInString } from './permutation-in-string';
import { mergeTwoSortedLists } from './merge-two-sorted-lists';
import { courseScheduleII } from './course-schedule-ii';

export const algorithms: Algorithm[] = [
  twoSum,
  permutationInString,
  mergeTwoSortedLists,
  courseScheduleII,
];

export function getAlgorithmById(id: string): Algorithm | undefined {
  return algorithms.find((algo) => algo.id === id);
}
