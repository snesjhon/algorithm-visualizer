import { create } from 'zustand';
import { AlgorithmStep, PlaybackState } from '@/lib/types';

interface VisualizationStore {
  // Current algorithm steps
  steps: AlgorithmStep[];
  setSteps: (steps: AlgorithmStep[]) => void;

  // Playback state
  playback: PlaybackState;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  play: () => void;
  pause: () => void;
  reset: () => void;
  setSpeed: (speed: number) => void;

  // Playback interval
  playbackInterval: NodeJS.Timeout | null;
  setPlaybackInterval: (interval: NodeJS.Timeout | null) => void;
}

export const useVisualizationStore = create<VisualizationStore>((set, get) => ({
  steps: [],
  setSteps: (steps) =>
    set({
      steps,
      playback: {
        ...get().playback,
        totalSteps: steps.length,
        currentStep: 0,
      },
    }),

  playback: {
    isPlaying: false,
    currentStep: 0,
    speed: 1000,
    totalSteps: 0,
  },

  setCurrentStep: (step) =>
    set((state) => ({
      playback: {
        ...state.playback,
        currentStep: Math.max(0, Math.min(step, state.steps.length - 1)),
      },
    })),

  nextStep: () => {
    const { playback, steps } = get();
    if (playback.currentStep < steps.length - 1) {
      set((state) => ({
        playback: {
          ...state.playback,
          currentStep: state.playback.currentStep + 1,
        },
      }));
    } else {
      get().pause();
    }
  },

  prevStep: () => {
    const { playback } = get();
    if (playback.currentStep > 0) {
      set((state) => ({
        playback: {
          ...state.playback,
          currentStep: state.playback.currentStep - 1,
        },
      }));
    }
  },

  play: () => {
    const store = get();
    if (store.playback.currentStep >= store.steps.length - 1) {
      store.reset();
    }

    set((state) => ({
      playback: { ...state.playback, isPlaying: true },
    }));

    const interval = setInterval(() => {
      const currentStore = get();
      if (
        currentStore.playback.currentStep >= currentStore.steps.length - 1 ||
        !currentStore.playback.isPlaying
      ) {
        currentStore.pause();
      } else {
        currentStore.nextStep();
      }
    }, store.playback.speed);

    store.setPlaybackInterval(interval);
  },

  pause: () => {
    const { playbackInterval } = get();
    if (playbackInterval) {
      clearInterval(playbackInterval);
    }
    set((state) => ({
      playback: { ...state.playback, isPlaying: false },
      playbackInterval: null,
    }));
  },

  reset: () => {
    get().pause();
    set((state) => ({
      playback: { ...state.playback, currentStep: 0 },
    }));
  },

  setSpeed: (speed) =>
    set((state) => ({
      playback: { ...state.playback, speed },
    })),

  playbackInterval: null,
  setPlaybackInterval: (interval) => set({ playbackInterval: interval }),
}));
