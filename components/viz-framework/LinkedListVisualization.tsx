'use client';

interface LinkedListNode {
  value: string | number;
  next: boolean;
}

interface LinkedListVisualizationProps {
  name: string;
  nodes: LinkedListNode[];
  highlights?: number[];
  pointers?: { index: number; label: string; color?: string }[];
}

export function LinkedListVisualization({
  name,
  nodes,
  highlights = [],
  pointers = [],
}: LinkedListVisualizationProps) {
  if (nodes.length === 0) {
    return (
      <div className="flex flex-col gap-2">
        <div className="text-xs font-mono text-slate-400">{name}</div>
        <div className="flex items-center gap-2 p-4 bg-slate-800/30 rounded border border-slate-700/50">
          <span className="text-xs text-slate-500 italic">null</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="text-xs font-mono text-slate-400">{name}</div>
      <div className="flex items-start gap-1 p-4 bg-slate-800/30 rounded border border-slate-700/50 overflow-x-auto">
        {nodes.map((node, index) => {
          const isHighlighted = highlights.includes(index);
          const nodePointers = pointers.filter((p) => p.index === index);

          return (
            <div key={index} className="flex items-center gap-1 flex-shrink-0">
              {/* Node container with pointers */}
              <div className="flex flex-col items-center gap-1">
                {/* Pointer labels above */}
                <div className="h-5 flex items-center gap-1">
                  {nodePointers.map((pointer, pIdx) => (
                    <div
                      key={pIdx}
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                      style={{
                        backgroundColor: pointer.color || '#3b82f6',
                        color: 'white',
                      }}
                    >
                      {pointer.label}
                    </div>
                  ))}
                </div>

                {/* Node box */}
                <div
                  className={`
                    relative flex items-center justify-center
                    w-14 h-14 rounded-lg border-2 font-mono text-sm
                    transition-all duration-200
                    ${
                      isHighlighted
                        ? 'border-yellow-400 bg-yellow-400/20 shadow-lg shadow-yellow-400/20'
                        : 'border-slate-600 bg-slate-700/50'
                    }
                  `}
                >
                  <span className="font-semibold">{node.value}</span>

                  {/* Next pointer indicator inside node */}
                  {node.next && (
                    <div className="absolute -right-1 top-1/2 -translate-y-1/2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full" />
                    </div>
                  )}
                </div>
              </div>

              {/* Arrow to next node */}
              {node.next && (
                <div className="flex items-center px-1">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    className="text-blue-400"
                  >
                    <path
                      d="M0 10 L12 10"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    />
                    <path
                      d="M10 6 L14 10 L10 14"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}

              {/* Null indicator at end of list */}
              {!node.next && index === nodes.length - 1 && (
                <div className="flex items-center px-2">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    className="text-slate-600"
                  >
                    <path
                      d="M0 10 L12 10"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    />
                    <path
                      d="M10 6 L14 10 L10 14"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-xs text-slate-500 italic ml-1">null</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
