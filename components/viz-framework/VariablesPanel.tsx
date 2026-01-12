'use client';

import { motion } from 'framer-motion';

interface Variable {
  name: string;
  value: string | number | boolean;
  highlight?: boolean;
}

interface VariablesPanelProps {
  variables: Variable[];
}

export function VariablesPanel({ variables }: VariablesPanelProps) {
  if (variables.length === 0) return null;

  return (
    <div className="flex flex-col gap-1.5 flex-shrink-0">
      <h4 className="text-xs font-semibold text-slate-300">Variables</h4>
      <div className="flex flex-wrap gap-2">
        {variables.map((variable, index) => (
          <motion.div
            key={`${variable.name}-${index}`}
            className={`px-3 py-1.5 rounded border-2 transition-colors ${
              variable.highlight
                ? 'bg-blue-600 border-blue-400'
                : 'bg-slate-700 border-slate-600'
            }`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="text-[10px] text-slate-400">{variable.name}</div>
            <div className="font-mono font-semibold text-sm">
              {String(variable.value)}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
