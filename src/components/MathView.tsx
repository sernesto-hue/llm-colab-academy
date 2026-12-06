import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  math: string;
  block?: boolean;
  className?: string;
  label?: string;
}

export const MathBlock: React.FC<MathBlockProps> = ({
  math,
  block = false,
  className = '',
  label,
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math.trim(), {
        displayMode: block,
        throwOnError: false,
        output: 'htmlAndMathml',
      });
    } catch (e) {
      console.error('KaTeX render error:', e);
      return `<code class="font-mono text-amber-300">${math}</code>`;
    }
  }, [math, block]);

  if (block) {
    return (
      <div className={`my-4 p-4 rounded-xl bg-slate-950/80 border border-slate-800 shadow-inner overflow-x-auto ${className}`}>
        {label && (
          <div className="text-[11px] font-mono uppercase tracking-wider text-indigo-400 font-semibold mb-2 flex items-center justify-between border-b border-slate-800/80 pb-1.5">
            <span>📐 {label}</span>
            <span className="text-[10px] text-slate-500 font-normal">Notation Mathématique Officielle</span>
          </div>
        )}
        <div
          className="text-slate-100 flex justify-center py-2 text-base md:text-lg overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    );
  }

  return (
    <span
      className={`inline-block mx-1 px-1.5 py-0.5 rounded bg-slate-800/80 border border-slate-700/60 text-slate-100 text-xs md:text-sm font-serif ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/**
 * Parses markdown text containing $inline$ and $$block$$ math expressions
 * and converts them into React elements.
 */
export const MarkdownWithMath: React.FC<{ content: string; className?: string }> = ({
  content,
  className = '',
}) => {
  // Split by $$...$$ for display block math
  const blockParts = content.split(/\$\$(.*?)\$\$/gs);

  return (
    <div className={`space-y-3 ${className}`}>
      {blockParts.map((blockPart, bIdx) => {
        // Odd indices are the captured math equations inside $$...$$
        if (bIdx % 2 === 1) {
          return <MathBlock key={bIdx} math={blockPart} block={true} />;
        }

        // Even indices are regular text which might contain inline $...$
        if (!blockPart.trim()) return null;

        const inlineParts = blockPart.split(/\$(.*?)\$/g);

        return (
          <span key={bIdx} className="leading-relaxed">
            {inlineParts.map((inlinePart, iIdx) => {
              if (iIdx % 2 === 1) {
                return <MathBlock key={iIdx} math={inlinePart} block={false} />;
              }
              return <span key={iIdx}>{inlinePart}</span>;
            })}
          </span>
        );
      })}
    </div>
  );
};
