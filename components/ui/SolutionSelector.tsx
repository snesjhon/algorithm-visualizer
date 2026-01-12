"use client";

import { AlgorithmSolution } from "@/lib/types";
import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface SolutionSelectorProps {
  solutions: AlgorithmSolution[];
  selectedSolutionId: string;
  onSelect: (solutionId: string) => void;
}

export function SolutionSelector({
  solutions,
  selectedSolutionId,
  onSelect,
}: SolutionSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedSolution = solutions.find((s) => s.id === selectedSolutionId);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (solutions.length <= 1) {
    return null; // Don't show selector if only one solution
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-2 py-1.5 bg-slate-800 border border-slate-700 rounded text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-between"
      >
        <span className="truncate text-left">
          {selectedSolution?.name || "Select a solution"}
        </span>
        <ChevronDown
          size={16}
          className={`flex-shrink-0 transition-transform ml-2 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-slate-800 border border-slate-600 rounded shadow-lg z-10 overflow-hidden">
          {solutions.map((solution) => (
            <button
              key={solution.id}
              onClick={() => {
                onSelect(solution.id);
                setIsOpen(false);
              }}
              className={`w-full px-3 py-2 text-left hover:bg-slate-700 transition-colors border-b border-slate-700 last:border-b-0 ${
                solution.id === selectedSolutionId ? "bg-slate-700" : ""
              }`}
            >
              <div className="font-semibold text-sm">{solution.name}</div>
              {solution.description && (
                <div className="text-xs text-slate-400 mt-0.5">
                  {solution.description}
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
