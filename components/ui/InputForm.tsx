"use client";

import { Algorithm } from "@/lib/types";
import { useState, useEffect, useRef } from "react";
import { useSessionStorage } from "@/lib/hooks/useSessionStorage";

interface InputFormProps {
  algorithm: Algorithm;
  onRun: (input: any) => void;
}

export function InputForm({ algorithm, onRun }: InputFormProps) {
  const [storedValues, setStoredValues] = useSessionStorage<
    Record<string, Record<string, any>>
  >("algorithmInputs", {});

  const [values, setValues] = useState<Record<string, any>>(
    algorithm.defaultInput,
  );
  const prevAlgorithmId = useRef(algorithm.id);

  // Load stored values when algorithm changes
  useEffect(() => {
    if (prevAlgorithmId.current !== algorithm.id) {
      const stored = storedValues[algorithm.id];
      setValues(stored || algorithm.defaultInput);
      prevAlgorithmId.current = algorithm.id;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [algorithm.id, algorithm.defaultInput]);

  // Initialize from session storage on mount
  useEffect(() => {
    const stored = storedValues[algorithm.id];
    if (stored) {
      setValues(stored);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save values to session storage when they change
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setStoredValues((prev) => ({
        ...prev,
        [algorithm.id]: values,
      }));
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [values, algorithm.id, setStoredValues]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Parse values based on field type
    const parsedValues: Record<string, any> = {};
    algorithm.inputConfig.fields.forEach((field) => {
      const value = values[field.name];
      if (field.type === "array") {
        parsedValues[field.name] =
          typeof value === "string"
            ? value.split(",").map((v) => {
                const trimmed = v.trim();
                return isNaN(Number(trimmed)) ? trimmed : Number(trimmed);
              })
            : value;
      } else if (field.type === "number") {
        parsedValues[field.name] = Number(value);
      } else {
        parsedValues[field.name] = value;
      }
    });

    onRun(parsedValues);
  };

  const handleReset = () => {
    setValues(algorithm.defaultInput);
    // Also clear from session storage
    setStoredValues((prev) => {
      const updated = { ...prev };
      delete updated[algorithm.id];
      return updated;
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {algorithm.inputConfig.fields.map((field) => (
        <div key={field.name} className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-300">
            {field.name}
            <span className="ml-2 text-xs text-slate-500">({field.type})</span>
          </label>
          <input
            type="text"
            value={
              field.type === "array" && Array.isArray(values[field.name])
                ? values[field.name].join(",")
                : (values[field.name] ?? "")
            }
            onChange={(e) =>
              setValues({ ...values, [field.name]: e.target.value })
            }
            placeholder={field.placeholder}
            className="px-3 py-2 bg-slate-700 border border-slate-600 rounded text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      ))}

      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded font-semibold transition-colors"
        >
          Run
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded font-semibold transition-colors"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
