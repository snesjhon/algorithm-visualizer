'use client';

import { motion } from 'framer-motion';

interface QueueVisualizationProps {
  name: string;
  items: (string | number)[];
  highlights?: number[];
}

export function QueueVisualization({
  name,
  items,
  highlights = [],
}: QueueVisualizationProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col gap-2">
        <h4 className="text-xs font-semibold text-slate-300">{name}</h4>
        <div className="p-4 bg-slate-800/30 rounded border border-slate-700/50">
          <span className="text-xs text-slate-500 italic">Empty queue</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-xs font-semibold text-slate-300">{name}</h4>
      <div className="flex items-center gap-2">
        {/* Front label */}
        <div className="text-[10px] text-slate-400 font-semibold">FRONT</div>

        {/* Queue items */}
        <div className="flex gap-1 p-2 bg-slate-800/30 rounded border border-slate-700/50">
          {items.map((item, index) => {
            const isHighlighted = highlights.includes(index);
            return (
              <motion.div
                key={`${name}-${index}`}
                className={`w-10 h-10 flex items-center justify-center rounded border-2 font-mono font-semibold text-sm ${
                  isHighlighted
                    ? 'bg-blue-600 border-blue-400 text-white'
                    : 'bg-slate-700 border-slate-600 text-slate-200'
                }`}
                initial={{ scale: 0, opacity: 0, x: -20 }}
                animate={{ scale: 1, opacity: 1, x: 0 }}
                exit={{ scale: 0, opacity: 0, x: 20 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                {item}
              </motion.div>
            );
          })}
        </div>

        {/* Rear label */}
        <div className="text-[10px] text-slate-400 font-semibold">REAR</div>
      </div>
    </div>
  );
}
