'use client';

import { useVisualizationStore } from '@/lib/stores/visualization-store';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
} from 'lucide-react';

export function PlaybackControls() {
  const {
    playback,
    play,
    pause,
    nextStep,
    prevStep,
    reset,
    setSpeed,
    steps,
  } = useVisualizationStore();

  const { isPlaying, currentStep, speed, totalSteps } = playback;

  return (
    <div className="flex flex-col gap-4">
      {/* Controls */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={reset}
          className="p-2 hover:bg-slate-700 rounded transition-colors disabled:opacity-50"
          disabled={currentStep === 0}
          title="Reset"
        >
          <RotateCcw size={20} />
        </button>

        <button
          onClick={prevStep}
          className="p-2 hover:bg-slate-700 rounded transition-colors disabled:opacity-50"
          disabled={currentStep === 0}
          title="Previous Step"
        >
          <SkipBack size={20} />
        </button>

        <button
          onClick={isPlaying ? pause : play}
          className="p-3 bg-blue-600 hover:bg-blue-700 rounded-full transition-colors disabled:opacity-50"
          disabled={totalSteps === 0}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>

        <button
          onClick={nextStep}
          className="p-2 hover:bg-slate-700 rounded transition-colors disabled:opacity-50"
          disabled={currentStep >= totalSteps - 1}
          title="Next Step"
        >
          <SkipForward size={20} />
        </button>
      </div>

      {/* Progress bar */}
      <div className="flex flex-col gap-2">
        <input
          type="range"
          min={0}
          max={Math.max(0, totalSteps - 1)}
          value={currentStep}
          onChange={(e) =>
            useVisualizationStore.getState().setCurrentStep(Number(e.target.value))
          }
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
          disabled={totalSteps === 0}
        />
      </div>

      {/* Speed control */}
      <div className="flex items-center justify-between">
        <label className="text-sm text-slate-400">Speed</label>
        <div className="flex gap-2">
          {[
            { label: '0.5x', value: 2000 },
            { label: '1x', value: 1000 },
            { label: '1.5x', value: 666 },
            { label: '2x', value: 500 },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => setSpeed(option.value)}
              className={`px-3 py-1 rounded text-xs transition-colors ${
                speed === option.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
