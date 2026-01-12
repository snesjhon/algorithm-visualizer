'use client';

import { motion } from 'framer-motion';

interface GraphNode {
  id: number | string;
  label: string;
}

interface GraphEdge {
  from: number | string;
  to: number | string;
}

interface GraphVisualizationProps {
  name: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
  highlightedNodes?: (number | string)[];
  highlightedEdges?: Array<{ from: number | string; to: number | string }>;
}

export function GraphVisualization({
  name,
  nodes,
  edges,
  highlightedNodes = [],
  highlightedEdges = [],
}: GraphVisualizationProps) {
  // SVG dimensions
  const svgWidth = 400;
  const svgHeight = 280;
  const centerX = svgWidth / 2;
  const centerY = svgHeight / 2;

  // Calculate positions in a circular layout
  const getNodePosition = (index: number, total: number) => {
    const radius = Math.min(120, Math.max(60, total * 12));
    const angle = (index * 2 * Math.PI) / total - Math.PI / 2;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  };

  const isEdgeHighlighted = (edge: GraphEdge) => {
    return highlightedEdges.some(
      (he) => he.from === edge.from && he.to === edge.to
    );
  };

  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-xs font-semibold text-slate-300">{name}</h4>
      <div className="relative w-full bg-slate-800/30 rounded border border-slate-700/50 flex items-center justify-center p-4">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto max-h-[300px]"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Draw edges */}
          {edges.map((edge, index) => {
            const fromNode = nodes.find((n) => n.id === edge.from);
            const toNode = nodes.find((n) => n.id === edge.to);
            if (!fromNode || !toNode) return null;

            const fromIndex = nodes.indexOf(fromNode);
            const toIndex = nodes.indexOf(toNode);
            const fromPos = getNodePosition(fromIndex, nodes.length);
            const toPos = getNodePosition(toIndex, nodes.length);

            // Calculate arrow direction
            const dx = toPos.x - fromPos.x;
            const dy = toPos.y - fromPos.y;
            const angle = Math.atan2(dy, dx);
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Shorten the line to stop at node boundaries
            const nodeRadius = 20;
            const startX = fromPos.x + (nodeRadius * dx) / distance;
            const startY = fromPos.y + (nodeRadius * dy) / distance;
            const endX = toPos.x - (nodeRadius * dx) / distance;
            const endY = toPos.y - (nodeRadius * dy) / distance;

            const isHighlighted = isEdgeHighlighted(edge);

            return (
              <g key={`edge-${index}`}>
                {/* Edge line */}
                <motion.line
                  x1={startX}
                  y1={startY}
                  x2={endX}
                  y2={endY}
                  stroke={isHighlighted ? '#10b981' : '#64748b'}
                  strokeWidth={isHighlighted ? 2.5 : 1.5}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                />
                {/* Arrow head */}
                <motion.polygon
                  points={`${endX},${endY} ${endX - 8 * Math.cos(angle - Math.PI / 6)},${endY - 8 * Math.sin(angle - Math.PI / 6)} ${endX - 8 * Math.cos(angle + Math.PI / 6)},${endY - 8 * Math.sin(angle + Math.PI / 6)}`}
                  fill={isHighlighted ? '#10b981' : '#64748b'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 + 0.2 }}
                />
              </g>
            );
          })}

          {/* Draw nodes */}
          {nodes.map((node, index) => {
            const pos = getNodePosition(index, nodes.length);
            const isHighlighted = highlightedNodes.includes(node.id);

            return (
              <motion.g
                key={`node-${node.id}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                {/* Node circle */}
                <motion.circle
                  cx={pos.x}
                  cy={pos.y}
                  r={20}
                  fill={isHighlighted ? '#3b82f6' : '#475569'}
                  stroke={isHighlighted ? '#60a5fa' : '#64748b'}
                  strokeWidth={2}
                  animate={{
                    scale: isHighlighted ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                  style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
                />
                {/* Node label */}
                <text
                  x={pos.x}
                  y={pos.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-sm font-mono font-semibold"
                  fill={isHighlighted ? 'white' : '#e2e8f0'}
                >
                  {node.label}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
