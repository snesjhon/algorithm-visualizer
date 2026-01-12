'use client';

import { useVisualizationStore } from '@/lib/stores/visualization-store';
import { ArrayVisualization } from './ArrayVisualization';
import { LinkedListVisualization } from './LinkedListVisualization';
import { MapVisualization } from './MapVisualization';
import { GraphVisualization } from './GraphVisualization';
import { QueueVisualization } from './QueueVisualization';
import { VariablesPanel } from './VariablesPanel';

export function VisualizationCanvas() {
  const { steps, playback } = useVisualizationStore();
  const currentState = steps[playback.currentStep]?.state;

  if (!currentState) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-slate-400">
          Configure input and click Run to start visualization
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 p-4 h-full">
      {/* Description */}
      <div className="p-2 bg-slate-900/50 rounded border border-slate-700/50 flex-shrink-0">
        <p className="text-xs text-slate-300">{currentState.description}</p>
      </div>

        {/* Variables */}
        {currentState.variables && currentState.variables.length > 0 && (
          <VariablesPanel variables={currentState.variables} />
        )}

        {/* Queues - show first for better visibility */}
        {currentState.queues?.map((queue, index) => (
          <QueueVisualization
            key={`queue-${index}`}
            name={queue.name}
            items={queue.items}
            highlights={queue.highlights}
          />
        ))}

        {/* Arrays */}
        {currentState.arrays?.map((array, index) => (
          <ArrayVisualization
            key={`array-${index}`}
            name={array.name}
            values={array.values}
            highlights={array.highlights}
            pointers={array.pointers}
          />
        ))}

        {/* Linked Lists */}
        {currentState.linkedLists?.map((list, index) => (
          <LinkedListVisualization
            key={`list-${index}`}
            name={list.name}
            nodes={list.nodes}
            highlights={list.highlights}
            pointers={list.pointers}
          />
        ))}

        {/* Graphs - show last to avoid taking too much space */}
        {currentState.graphs?.map((graph, index) => (
          <GraphVisualization
            key={`graph-${index}`}
            name={graph.name}
            nodes={graph.nodes}
            edges={graph.edges}
            highlightedNodes={graph.highlightedNodes}
            highlightedEdges={graph.highlightedEdges}
          />
        ))}

      {/* Maps */}
      {currentState.maps?.map((map, index) => (
        <MapVisualization
          key={`map-${index}`}
          name={map.name}
          entries={map.entries}
          highlights={map.highlights}
        />
      ))}
    </div>
  );
}
