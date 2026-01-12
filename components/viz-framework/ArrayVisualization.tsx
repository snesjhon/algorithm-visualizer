'use client';

import { motion } from 'framer-motion';

interface ArrayVisualizationProps {
  name: string;
  values: (string | number)[];
  highlights?: number[];
  pointers?: { index: number; label: string; color?: string }[];
}

export function ArrayVisualization({
  name,
  values,
  highlights = [],
  pointers = [],
}: ArrayVisualizationProps) {
  return (
    <div className="flex flex-col gap-1.5 flex-shrink-0">
      <h4 className="text-xs font-semibold text-slate-300">{name}</h4>
      <div className="relative">
        {/* Pointers above array */}
        <div className="flex gap-1 mb-5 relative" style={{ height: '18px' }}>
          {pointers.map((pointer, idx) => (
            <motion.div
              key={pointer.label}
              className="absolute flex flex-col items-center"
              initial={false}
              animate={{
                x: pointer.index * 52, // 48px width + 4px gap
              }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              style={{ y: 0 }}
            >
              <div
                className={`text-[10px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap`}
                style={{
                  backgroundColor: pointer.color || '#3b82f6',
                  color: 'white',
                }}
              >
                {pointer.label}
              </div>
              <div
                className="w-0.5 h-2"
                style={{ backgroundColor: pointer.color || '#3b82f6' }}
              />
            </motion.div>
          ))}
        </div>

        {/* Array cells */}
        <div className="flex gap-1">
          {values.map((value, index) => {
            const isHighlighted = highlights.includes(index);
            return (
              <motion.div
                key={`${name}-${index}`}
                className={`flex flex-col items-center gap-0.5`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                <motion.div
                  className={`w-12 h-12 flex items-center justify-center rounded border-2 font-mono font-semibold text-sm transition-colors ${
                    isHighlighted
                      ? 'bg-blue-600 border-blue-400 text-white'
                      : 'bg-slate-700 border-slate-600 text-slate-200'
                  }`}
                  animate={{
                    scale: isHighlighted ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {value}
                </motion.div>
                <div className="text-[10px] text-slate-500">{index}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
