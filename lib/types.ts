// Core types for algorithm visualization framework

export type StepAction =
  | 'initialize'
  | 'compare'
  | 'swap'
  | 'assign'
  | 'increment'
  | 'decrement'
  | 'return'
  | 'highlight'
  | 'updateMap';

export interface VisualizationState {
  // Current data structures being visualized
  arrays?: Array<{
    name: string;
    values: (string | number)[];
    highlights?: number[]; // indices to highlight
    pointers?: { index: number; label: string; color?: string }[];
  }>;

  linkedLists?: Array<{
    name: string;
    nodes: Array<{
      value: string | number;
      next: boolean; // whether this node has a next pointer
    }>;
    highlights?: number[]; // node indices to highlight
    pointers?: { index: number; label: string; color?: string }[];
  }>;

  variables?: {
    name: string;
    value: string | number | boolean;
    highlight?: boolean;
  }[];

  maps?: {
    name: string;
    entries: [string | number, string | number][];
    highlights?: (string | number)[]; // keys to highlight
  }[];

  graphs?: Array<{
    name: string;
    nodes: Array<{
      id: number | string;
      label: string;
    }>;
    edges: Array<{
      from: number | string;
      to: number | string;
    }>;
    highlightedNodes?: (number | string)[];
    highlightedEdges?: Array<{ from: number | string; to: number | string }>;
  }>;

  queues?: Array<{
    name: string;
    items: (string | number)[];
    highlights?: number[]; // indices to highlight
  }>;

  // Code line being executed
  currentLine: number;

  // Metadata
  description: string;
  action: StepAction;
}

export interface AlgorithmStep {
  state: VisualizationState;
  line: number;
  description: string;
}

export interface AlgorithmSolution {
  id: string;
  name: string;
  description?: string;

  // The actual algorithm code as a string
  code: string;

  // Function that generates steps for the visualization
  execute: (input: any) => AlgorithmStep[];
}

export interface Algorithm {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string[];

  // Multiple solutions for this algorithm
  solutions: AlgorithmSolution[];

  // Default test case
  defaultInput: any;

  // Input configuration for the UI
  inputConfig: {
    fields: {
      name: string;
      type: 'string' | 'number' | 'array';
      placeholder?: string;
    }[];
  };
}

export interface PlaybackState {
  isPlaying: boolean;
  currentStep: number;
  speed: number; // milliseconds per step
  totalSteps: number;
}
