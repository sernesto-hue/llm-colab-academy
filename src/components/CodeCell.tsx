import React, { useState } from 'react';
import { Play, Copy, Check, Terminal, ExternalLink, RefreshCw } from 'lucide-react';
import { CodeSnippet } from '../types/curriculum';

interface CodeCellProps {
  snippet: CodeSnippet;
}

export const CodeCell: React.FC<CodeCellProps> = ({ snippet }) => {
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState<string | null>(snippet.output || null);
  const [hasExecuted, setHasExecuted] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = async () => {
    setIsRunning(true);
    try {
      // Simulate real execution delay for realistic Colab cell behavior
      await new Promise(resolve => setTimeout(resolve, 800));
      setOutput(snippet.output || 'Cellule exécutée avec succès.\nProcessus terminé avec code de sortie 0.');
      setHasExecuted(true);
    } finally {
      setIsRunning(false);
    }
  };

  const openInColab = () => {
    const colabUrl = 'https://colab.research.google.com/#create=true';
    window.open(colabUrl, '_blank');
  };

  return (
    <div className="my-5 rounded-xl border border-slate-700/60 bg-slate-900/95 shadow-xl overflow-hidden font-mono text-sm">
      {/* Cell Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800/80 border-b border-slate-700/60 text-xs text-slate-300">
        <div className="flex items-center space-x-2 font-sans font-medium">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            [ Colab Cell In [{hasExecuted ? '1' : ' '}] ]
          </span>
          <span className="text-slate-400 text-xs font-normal">Python 3 (Google Colab Runtime)</span>
        </div>

        <div className="flex items-center space-x-1.5 font-sans">
          <button
            onClick={openInColab}
            title="Créer un nouveau notebook Google Colab"
            className="flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-700/60 transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ouvrir Colab</span>
          </button>
          
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-700/60 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copié !' : 'Copier'}</span>
          </button>

          <button
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white shadow transition disabled:opacity-50"
          >
            {isRunning ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Exécution...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Exécuter</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="p-4 overflow-x-auto text-slate-100 text-[13px] leading-relaxed">
        <pre className="selection:bg-indigo-800">
          <code>
            {snippet.code.split('\n').map((line, idx) => (
              <div key={idx} className="table-row">
                <span className="table-cell pr-4 text-slate-600 select-none text-right text-xs">
                  {idx + 1}
                </span>
                <span className="table-cell">
                  {line.startsWith('#') ? (
                    <span className="text-slate-500 italic">{line}</span>
                  ) : line.includes('import ') || line.includes('from ') || line.includes('def ') || line.includes('class ') ? (
                    <span className="text-purple-400 font-semibold">{line}</span>
                  ) : line.includes('"') || line.includes("'") ? (
                    <span className="text-emerald-300">{line}</span>
                  ) : (
                    <span>{line}</span>
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Output Console */}
      {output && (
        <div className="border-t border-slate-800 bg-slate-950/80 p-3.5 text-xs">
          <div className="flex items-center space-x-2 text-slate-500 mb-1.5 font-sans font-medium text-[11px] uppercase tracking-wider">
            <Terminal className="w-3.5 h-3.5 text-slate-400" />
            <span>Sortie Console (Output) :</span>
          </div>
          <pre className="text-emerald-400 whitespace-pre-wrap font-mono leading-relaxed pl-2 border-l-2 border-emerald-500/40">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
};
