'use client';

import { useEffect, useRef } from 'react';
import { useVisualizationStore } from '@/lib/stores/visualization-store';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodePanelProps {
  code: string;
  language?: string;
}

export function CodePanel({ code, language = 'typescript' }: CodePanelProps) {
  const { playback, steps } = useVisualizationStore();
  const currentLine = steps[playback.currentStep]?.line || 0;
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const lines = code.split('\n');

  // Auto-scroll to highlighted line
  useEffect(() => {
    if (!scrollContainerRef.current || currentLine === 0) return;

    // Wait for SyntaxHighlighter to render
    setTimeout(() => {
      const container = scrollContainerRef.current;
      const highlightedElement = container?.querySelector(
        '.code-line-highlighted'
      ) as HTMLElement;

      if (highlightedElement && container) {
        const containerHeight = container.clientHeight;
        const elementTop = highlightedElement.offsetTop;
        const elementHeight = highlightedElement.clientHeight;

        // Calculate scroll position to center the element
        const scrollPosition = elementTop - (containerHeight / 2) + (elementHeight / 2);

        container.scrollTo({
          top: scrollPosition,
          behavior: 'smooth',
        });
      }
    }, 50);
  }, [currentLine]);

  return (
    <div className="bg-slate-900 border-r border-slate-700 overflow-hidden h-full">
      <div ref={scrollContainerRef} className="relative overflow-auto h-full">
        <style jsx global>{`
          .code-line {
            transition: background-color 0.2s ease;
            display: block;
            padding: 0 1rem;
            margin: 0;
          }
          .code-line-highlighted {
            background-color: rgba(59, 130, 246, 0.3) !important;
            border-left: 3px solid rgb(59, 130, 246);
          }
          .line-number {
            display: inline-block;
            width: 2.5rem;
            text-align: right;
            margin-right: 1rem;
            user-select: none;
            opacity: 0.5;
          }
        `}</style>
        <SyntaxHighlighter
          language={language}
          style={vscDarkPlus}
          showLineNumbers={true}
          wrapLines={true}
          lineProps={(lineNumber) => {
            const isHighlighted = lineNumber === currentLine;
            return {
              className: `code-line ${
                isHighlighted ? 'code-line-highlighted' : ''
              }`,
            };
          }}
          customStyle={{
            margin: 0,
            padding: '1rem 0',
            background: 'transparent',
            fontSize: '0.875rem',
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
