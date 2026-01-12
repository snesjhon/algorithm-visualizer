"use client";

import { useState, useEffect } from "react";
import { algorithms } from "@/lib/algorithms";
import { Algorithm } from "@/lib/types";
import { useVisualizationStore } from "@/lib/stores/visualization-store";
import { useSessionStorage } from "@/lib/hooks/useSessionStorage";
import { VisualizationCanvas } from "@/components/viz-framework/VisualizationCanvas";
import { CodePanel } from "@/components/viz-framework/CodePanel";
import { PlaybackControls } from "@/components/viz-framework/PlaybackControls";
import { InputForm } from "@/components/ui/InputForm";
import { Select } from "@/components/ui/Select";

export default function Home() {
  const [selectedAlgorithmId, setSelectedAlgorithmId] =
    useSessionStorage<string>("selectedAlgorithmId", algorithms[0].id);
  const [selectedSolutionId, setSelectedSolutionId] = useSessionStorage<string>(
    "selectedSolutionId",
    algorithms[0].solutions[0].id,
  );
  const { setSteps, reset } = useVisualizationStore();

  // Get the actual algorithm object from the ID
  const selectedAlgorithm =
    algorithms.find((a) => a.id === selectedAlgorithmId) || algorithms[0];

  const currentSolution =
    selectedAlgorithm.solutions.find((s) => s.id === selectedSolutionId) ||
    selectedAlgorithm.solutions[0];

  const handleRun = (input: any) => {
    reset();
    const steps = currentSolution.execute(input);
    setSteps(steps);
  };

  const handleAlgorithmChange = (id: string) => {
    const algo = algorithms.find((a) => a.id === id);
    if (algo) {
      setSelectedAlgorithmId(id);
      setSelectedSolutionId(algo.solutions[0].id); // Reset to first solution
      reset();
    }
  };

  const handleSolutionChange = (solutionId: string) => {
    setSelectedSolutionId(solutionId);
    reset();
  };

  return (
    <div className="h-screen bg-slate-950 text-white flex overflow-hidden">
      {/* Left sidebar - 18% full height */}
      <aside className="w-[18%] border-r border-slate-800 bg-slate-900 overflow-y-auto flex-shrink-0">
        <div className="p-4 flex flex-col gap-4">
          {/* Logo */}
          <div className="mb-2">
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Algorithm Visualizer
            </h1>
          </div>

          {/* Algorithm selector */}
          <div>
            <label className="text-xs font-semibold mb-2 block text-slate-400">
              Algorithm
            </label>
            <Select
              options={algorithms.map((algo) => ({
                id: algo.id,
                label: algo.title,
              }))}
              value={selectedAlgorithm.id}
              onChange={handleAlgorithmChange}
            />
          </div>

          {/* Solution selector */}
          {selectedAlgorithm.solutions.length > 1 && (
            <div>
              <label className="text-xs font-semibold mb-2 block text-slate-400">
                Solution Approach
              </label>
              <Select
                options={selectedAlgorithm.solutions.map((solution) => ({
                  id: solution.id,
                  label: solution.name,
                  description: solution.description,
                }))}
                value={selectedSolutionId}
                onChange={handleSolutionChange}
              />
            </div>
          )}

          {/* Input form */}
          <div>
            <label className="text-xs font-semibold mb-2 block text-slate-400">
              Inputs
            </label>
            <InputForm algorithm={selectedAlgorithm} onRun={handleRun} />
          </div>
        </div>
      </aside>

      {/* Right side: Visualization (70%) top + Code with controls (30%) bottom */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Visualization - 70% of height */}
        <div className="h-[70%] overflow-y-auto flex-shrink-0 bg-slate-800/30">
          <VisualizationCanvas />
        </div>

        {/* Code section with integrated controls - 30% of height */}
        <div className="h-[30%] border-t border-slate-800 flex flex-shrink-0">
          {/* Code Panel - 80% */}
          <div className="w-[80%] overflow-y-auto">
            <CodePanel code={currentSolution.code} />
          </div>

          {/* Playback controls - 20% */}
          <div className="w-[20%] overflow-y-auto bg-slate-900 p-4">
            <PlaybackControls />
          </div>
        </div>
      </div>
    </div>
  );
}
