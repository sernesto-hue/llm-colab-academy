import React, { useState } from 'react';
import {
  Download,
  ExternalLink,
  Award,
  BookOpen,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  HelpCircle,
  AlertTriangle,
  Lightbulb,
  FileCode,
} from 'lucide-react';
import { ModuleDossier } from '../types/curriculum';
import { CodeCell } from './CodeCell';
import { TokenVisualizer } from './TokenVisualizer';
import { TemperatureSimulator } from './TemperatureSimulator';
import { RagLab } from './RagLab';
import { PromptPlayground } from './PromptPlayground';
import { FunctionCallingDemo } from './FunctionCallingDemo';
import { QuizModal } from './QuizModal';
import { MarkdownRenderer } from './MarkdownRenderer';
import { downloadNotebookFile } from '../utils/colabExport';

interface NotebookViewProps {
  module: ModuleDossier;
  isCompleted: boolean;
  onToggleComplete: (moduleId: string) => void;
  onNextModule?: () => void;
  onPrevModule?: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}

export const NotebookView: React.FC<NotebookViewProps> = ({
  module,
  isCompleted,
  onToggleComplete,
  onNextModule,
  onPrevModule,
  hasNext,
  hasPrev,
}) => {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const handleDownload = () => {
    downloadNotebookFile(module);
  };

  const handleOpenColab = () => {
    // Direct link to Google Colab research
    window.open('https://colab.research.google.com/#create=true', '_blank');
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8 max-w-5xl mx-auto w-full">
      {/* Top Breadcrumb & Status */}
      <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 mb-4 pb-3 border-b border-slate-800 gap-2">
        <div className="flex items-center space-x-2 font-mono">
          <span className="text-indigo-400">📂 dossier_llm_colab</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-200 font-semibold flex items-center gap-1.5">
            <FileCode className="w-3.5 h-3.5 text-amber-400" />
            {module.colabFileName}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
            ⏱ {module.estimatedTime}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
            📊 Niveau : {module.difficulty}
          </span>
          <button
            onClick={() => onToggleComplete(module.id)}
            className={`flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700'
            }`}
          >
            <CheckCircle className={`w-3 h-3 ${isCompleted ? 'text-emerald-400' : 'text-slate-500'}`} />
            <span>{isCompleted ? 'Validé' : 'Marquer comme terminé'}</span>
          </button>
        </div>
      </div>

      {/* Notebook Header Hero */}
      <div className="mb-8 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-indigo-950/40 border border-slate-700/80 p-6 md:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-mono font-semibold tracking-wider text-amber-400 uppercase mb-2">
              <span>{module.number}</span>
              <span>•</span>
              <span>Jupyter & Colab Ready</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-2">
              {module.title}
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl">
              {module.description}
            </p>
            
            <div className="flex flex-wrap gap-1.5 mt-4">
              {module.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-md text-[11px] bg-slate-800/80 text-slate-300 border border-slate-700/60 font-mono"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
            <button
              onClick={handleDownload}
              className="flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg transition"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger le Notebook (.ipynb)</span>
            </button>

            <button
              onClick={handleOpenColab}
              className="flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs border border-slate-600 transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Ouvrir Google Colab</span>
            </button>

            <button
              onClick={() => setIsQuizOpen(true)}
              className="flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 text-xs font-semibold transition"
            >
              <Award className="w-3.5 h-3.5 text-indigo-400" />
              <span>Passer le Quiz ({module.quiz.length} q.)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Notebook Content Sections */}
      <div className="space-y-10">
        {module.sections.map((section) => (
          <div
            key={section.id}
            id={section.id}
            className="rounded-2xl bg-slate-900/60 border border-slate-800/80 p-6 md:p-8 backdrop-blur-sm shadow-md"
          >
            {/* Section Title */}
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-slate-800">
              <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2.5">
                <span className="w-2 h-5 rounded-full bg-indigo-500 inline-block" />
                {section.title}
              </h2>
              {section.badge && (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-medium">
                  {section.badge}
                </span>
              )}
            </div>

            {/* Markdown Text Body with KaTeX Math Rendering */}
            <div className="text-slate-300 text-sm leading-relaxed">
              <MarkdownRenderer content={section.markdownContent} />
            </div>

            {/* Tips Callout */}
            {section.tips && section.tips.length > 0 && (
              <div className="mt-5 p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-xs text-indigo-200">
                <div className="flex items-center space-x-1.5 font-bold uppercase tracking-wider text-indigo-400 mb-2">
                  <Lightbulb className="w-4 h-4" />
                  <span>Conseils Clés pour Débuter</span>
                </div>
                <ul className="space-y-1.5 list-disc list-inside text-slate-300">
                  {section.tips.map((tip, tIdx) => (
                    <li key={tIdx} className="leading-relaxed">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Interactive Embedded Tool if present */}
            {section.interactiveComponent === 'tokenizer' && <TokenVisualizer />}
            {section.interactiveComponent === 'temperature' && <TemperatureSimulator />}
            {section.interactiveComponent === 'rag' && <RagLab />}
            {section.interactiveComponent === 'prompt-ab' && <PromptPlayground />}
            {section.interactiveComponent === 'function-calling' && <FunctionCallingDemo />}

            {/* Code Snippets */}
            {section.codeSnippets && section.codeSnippets.length > 0 && (
              <div className="mt-6">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FileCode className="w-4 h-4 text-emerald-400" />
                  <span>Code Python exécutable pour Colab :</span>
                </div>
                {section.codeSnippets.map((snippet) => (
                  <CodeCell key={snippet.id} snippet={snippet} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Module Navigation Footer */}
      <div className="mt-10 pt-6 border-t border-slate-800 flex items-center justify-between">
        <button
          onClick={onPrevModule}
          disabled={!hasPrev}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition disabled:opacity-30 disabled:pointer-events-none"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Module Précédent</span>
        </button>

        <button
          onClick={() => setIsQuizOpen(true)}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-semibold transition"
        >
          <Award className="w-4 h-4" />
          <span>Valider ce module par le Quiz</span>
        </button>

        <button
          onClick={onNextModule}
          disabled={!hasNext}
          className="flex items-center space-x-2 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg transition disabled:opacity-30 disabled:pointer-events-none"
        >
          <span>Module Suivant</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quiz Modal */}
      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        questions={module.quiz}
        moduleTitle={module.title}
        onComplete={() => onToggleComplete(module.id)}
      />
    </div>
  );
};
