import React from 'react';
import { Sparkles, Terminal, BookOpen, ExternalLink, Download, Layers } from 'lucide-react';

interface NavbarProps {
  activeTab: 'curriculum' | 'generator' | 'overview';
  onSelectTab: (tab: 'curriculum' | 'generator' | 'overview') => void;
  currentModuleName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  currentModuleName,
}) => {
  return (
    <header className="h-14 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-4 flex items-center justify-between font-sans shrink-0">
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-slate-300 hidden sm:inline">
            Runtime IA connecté
          </span>
        </div>

        <span className="text-slate-700">|</span>

        <div className="text-xs text-slate-400 font-mono">
          <span className="text-slate-500">Modèle:</span>{' '}
          <span className="text-indigo-400 font-semibold">gemini-3.8-flash</span>
        </div>
      </div>

      <div className="flex items-center space-x-1.5 sm:space-x-2">
        <button
          onClick={() => onSelectTab('overview')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
            activeTab === 'overview'
              ? 'bg-slate-800 text-white border border-slate-700'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Guide & Roadmap
        </button>

        <button
          onClick={() => onSelectTab('curriculum')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
            activeTab === 'curriculum'
              ? 'bg-slate-800 text-white border border-slate-700'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Notebooks ({currentModuleName || 'Modules'})
        </button>

        <button
          onClick={() => onSelectTab('generator')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center space-x-1 ${
            activeTab === 'generator'
              ? 'bg-blue-600/30 text-blue-300 border border-blue-500/50'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Terminal className="w-3.5 h-3.5 text-blue-400" />
          <span>Générateur Colab</span>
        </button>

        <a
          href="https://colab.research.google.com"
          target="_blank"
          rel="noreferrer"
          className="ml-2 flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow transition"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Google Colab</span>
        </a>
      </div>
    </header>
  );
};
