import React, { useState } from 'react';
import {
  Folder,
  FileCode,
  CheckCircle2,
  Cpu,
  Sliders,
  Database,
  Code,
  Wrench,
  Zap,
  Search,
  BookOpen,
  Sparkles,
  Download,
  Flame,
  ChevronRight,
  GraduationCap,
} from 'lucide-react';
import { ModuleDossier } from '../types/curriculum';

interface SidebarProps {
  modules: ModuleDossier[];
  activeModuleId: string;
  onSelectModule: (id: string) => void;
  completedModuleIds: string[];
  activeTab: 'curriculum' | 'generator' | 'overview';
  onSelectTab: (tab: 'curriculum' | 'generator' | 'overview') => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Cpu,
  Sliders,
  Database,
  Code,
  Wrench,
  Zap,
};

export const Sidebar: React.FC<SidebarProps> = ({
  modules,
  activeModuleId,
  onSelectModule,
  completedModuleIds,
  activeTab,
  onSelectTab,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredModules = modules.filter(
    (m) =>
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const completedCount = completedModuleIds.length;
  const progressPercent = Math.round((completedCount / modules.length) * 100);

  return (
    <aside className="w-80 shrink-0 border-r border-slate-800 bg-slate-950/90 flex flex-col h-full font-sans">
      {/* Brand & Folder Header */}
      <div className="p-4 border-b border-slate-800">
        <div className="flex items-center space-x-2.5 mb-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center text-white shadow-md">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight leading-none">
              LLM Colab Academy
            </h1>
            <p className="text-[11px] text-slate-400 mt-1 font-mono">
              dossier_llm_colab/
            </p>
          </div>
        </div>

        {/* Global Progress */}
        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between text-[11px] mb-1.5 font-medium">
            <span className="text-slate-400">Progression globale</span>
            <span className="text-emerald-400 font-mono font-bold">
              {completedCount} / {modules.length} modules ({progressPercent}%)
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Navigation Top Tabs */}
      <div className="p-3 border-b border-slate-800/80 space-y-1">
        <button
          onClick={() => onSelectTab('overview')}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition ${
            activeTab === 'overview'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <div className="flex items-center space-x-2">
            <BookOpen className="w-4 h-4" />
            <span>Guide & Feuille de Route Débutant</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
        </button>

        <button
          onClick={() => onSelectTab('generator')}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition ${
            activeTab === 'generator'
              ? 'bg-blue-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Générateur de Scripts Colab</span>
          </div>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-200 font-mono">
            Python
          </span>
        </button>
      </div>

      {/* Search Input */}
      <div className="px-3 pt-3 pb-1">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher (RAG, Tokens, Prompt...)"
            className="w-full pl-8 pr-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Notebook File Tree */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-2 py-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Folder className="w-3 h-3 text-amber-400" />
            Notebooks du Dossier ({filteredModules.length})
          </span>
        </div>

        {filteredModules.map((m) => {
          const Icon = ICON_MAP[m.iconName] || FileCode;
          const isSelected = activeTab === 'curriculum' && activeModuleId === m.id;
          const isDone = completedModuleIds.includes(m.id);

          return (
            <button
              key={m.id}
              onClick={() => {
                onSelectTab('curriculum');
                onSelectModule(m.id);
              }}
              className={`w-full text-left p-2.5 rounded-xl border transition group ${
                isSelected
                  ? 'bg-indigo-950/60 border-indigo-500/80 text-white shadow-md'
                  : 'bg-slate-900/40 border-slate-800/60 text-slate-300 hover:bg-slate-850 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <div
                    className={`p-1.5 rounded-lg ${
                      isSelected
                        ? 'bg-indigo-500/20 text-indigo-300'
                        : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold leading-tight line-clamp-1">
                      {m.shortTitle}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                      {m.colabFileName}
                    </div>
                  </div>
                </div>

                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700/60">
                    {m.estimatedTime}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer / Colab Quick Info */}
      <div className="p-3 border-t border-slate-800 bg-slate-900/40 text-[11px] text-slate-400">
        <div className="flex items-center justify-between mb-1">
          <span className="font-semibold text-slate-300">Format Standard :</span>
          <span className="text-amber-400 font-mono font-medium">Jupyter .ipynb</span>
        </div>
        <p className="text-[10px] text-slate-500 leading-normal">
          Compatible 100% Google Colab, VSCode Jupyter, Paperspace et Hugging Face Spaces.
        </p>
      </div>
    </aside>
  );
};
