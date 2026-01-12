'use client';

import { motion } from 'framer-motion';

interface MapVisualizationProps {
  name: string;
  entries: [string | number, string | number][];
  highlights?: (string | number)[];
}

export function MapVisualization({
  name,
  entries,
  highlights = [],
}: MapVisualizationProps) {
  return (
    <div className="flex flex-col gap-1.5 flex-shrink-0">
      <h4 className="text-xs font-semibold text-slate-300">{name}</h4>
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-1.5">
        {entries.map(([key, value], index) => {
          const isHighlighted = highlights.includes(key);
          return (
            <motion.div
              key={`${name}-${key}-${index}`}
              className={`flex items-center gap-1 p-2 rounded border-2 transition-colors ${
                isHighlighted
                  ? 'bg-blue-600 border-blue-400'
                  : 'bg-slate-700 border-slate-600'
              }`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
            >
              <div className="flex flex-col gap-0.5 min-w-0">
                <div className="text-[10px] text-slate-400 truncate">
                  {String(key)}
                </div>
                <div className="font-mono font-semibold text-xs truncate">
                  {String(value)}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      {entries.length === 0 && (
        <div className="text-xs text-slate-500 italic">Empty map</div>
      )}
    </div>
  );
}
