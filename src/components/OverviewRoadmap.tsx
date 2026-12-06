import React from 'react';
import {
  Compass,
  ArrowRight,
  Sparkles,
  ExternalLink,
  Download,
  BookOpen,
  Cpu,
  Layers,
  Database,
  Terminal,
  Zap,
  CheckCircle2,
  FileCode,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '../data/curriculumData';
import { downloadNotebookFile } from '../utils/colabExport';

interface OverviewRoadmapProps {
  onStartModule: (moduleId: string) => void;
  completedIds: string[];
}

export const OverviewRoadmap: React.FC<OverviewRoadmapProps> = ({
  onStartModule,
  completedIds,
}) => {
  const downloadAll = () => {
    CURRICULUM_MODULES.forEach((m, idx) => {
      setTimeout(() => downloadNotebookFile(m), idx * 250);
    });
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 py-8 md:px-8 max-w-5xl mx-auto w-full font-sans">
      {/* Hero Welcome */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-indigo-500/30 p-8 shadow-2xl mb-8 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
              <Compass className="w-3.5 h-3.5" />
              <span>Guide d'Orientation & Dossier Colab Pédagogique</span>
            </div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>🟢 100% Gratuit & Zéro Clé API Requise</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
            Bienvenue dans votre Dossier Colab pour Débuter avec les LLM
          </h1>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl mb-6">
            Vous souhaitez apprendre les Grands Modèles de Langage (LLM) sans vous perdre et **sans aucune clé API payante ni inscription compliquée** ?
            Ce dossier rassemble **6 notebooks Google Colab interactifs** utilisant des modèles ouverts gratuits (Qwen 2.5, Sentence-Transformers, PEFT) qui s'exécutent directement en mémoire dans Google Colab.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onStartModule('module-1')}
              className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition"
            >
              <span>Commencer le Module 01 (Fondations & Tokens)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={downloadAll}
              className="flex items-center space-x-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs border border-slate-700 transition"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger les 6 Notebooks (.ipynb)</span>
            </button>

            <a
              href="https://colab.research.google.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-2 px-4 py-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-medium text-xs border border-amber-500/30 transition"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Accéder à Google Colab officiel</span>
            </a>
          </div>
        </div>
      </div>

      {/* Quick Start Guide: How to use Google Colab */}
      <div className="my-8 rounded-2xl bg-slate-900/80 border border-slate-800 p-6">
        <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-amber-400" />
          Comment utiliser ce dossier dans Google Colab ?
        </h2>
        <p className="text-xs text-slate-400 mb-4">
          Google Colab (Colaboratory) est un service gratuit hébergé par Google qui fournit des environnements Jupyter Notebook avec accès à des GPU (comme le Nvidia T4) sans rien installer sur votre machine.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold font-mono mb-2">
              1
            </div>
            <div className="font-semibold text-slate-200 mb-1">Télécharger ou Copier</div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Téléchargez le fichier <code>.ipynb</code> du module souhaité ou copiez le code Python proposé dans les cellules.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold font-mono mb-2">
              2
            </div>
            <div className="font-semibold text-slate-200 mb-1">Ouvrir dans Colab</div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Rendez-vous sur <code>colab.research.google.com</code>, cliquez sur "Importer" (Upload) et choisissez votre fichier téléchargé.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold font-mono mb-2">
              3
            </div>
            <div className="font-semibold text-slate-200 mb-1">Exécuter les cellules</div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Appuyez sur <code>Shift + Entrée</code> pour exécuter le code pas à pas, modifier les paramètres et observer les sorties.
            </p>
          </div>
        </div>

        {/* Troubleshooting Colab pip errors */}
        <div className="mt-5 p-4 rounded-xl bg-slate-950 border border-amber-500/30 text-xs">
          <div className="flex items-center space-x-2 text-amber-400 font-bold mb-2">
            <span>⚠️ Dépannage rapide : Une erreur lors du <code>!pip install</code> ?</span>
          </div>
          <div className="space-y-2 text-slate-300 text-[11px] leading-relaxed">
            <p>
              1. <strong>Ne réinstallez pas PyTorch :</strong> Google Colab a <em>déjà</em> PyTorch avec support GPU CUDA préinstallé. La seule commande nécessaire est :
            </p>
            <div className="p-2.5 bg-slate-900 rounded-lg font-mono text-emerald-400 text-xs select-all border border-slate-800">
              !pip install -q transformers
            </div>
            <p>
              2. <strong>Erreur de syntaxe (SyntaxError) :</strong> Veillez à ne pas coller de texte comme <code>j ai cette erreur</code> à la fin de la ligne <code>print(...)</code>. Chaque commande Python doit être sur sa propre ligne.
            </p>
          </div>
        </div>
      </div>

      {/* The 6 Notebook Dossier Curriculum Cards */}
      <div className="my-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-white">Le Parcours en 6 Modules Indispensables</h2>
            <p className="text-xs text-slate-400">Suivez l'ordre recommandé pour une progression fluide et solide</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CURRICULUM_MODULES.map((mod, idx) => {
            const isDone = completedIds.includes(mod.id);
            return (
              <div
                key={mod.id}
                onClick={() => onStartModule(mod.id)}
                className="group p-5 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition cursor-pointer shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono font-bold text-amber-400 uppercase">
                      {mod.number}
                    </span>
                    <div className="flex items-center space-x-1.5">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                        ⏱ {mod.estimatedTime}
                      </span>
                      {isDone && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition mb-1.5">
                    {mod.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-3">
                    {mod.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {mod.tags.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] px-2 py-0.5 rounded bg-slate-800/80 text-slate-400 font-mono"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-medium text-indigo-400 group-hover:text-indigo-300">
                  <span className="font-mono text-[11px] text-slate-400">
                    📂 {mod.colabFileName}
                  </span>
                  <div className="flex items-center space-x-1">
                    <span>Ouvrir le notebook</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Practical Tips for Success */}
      <div className="p-6 rounded-2xl bg-indigo-950/30 border border-indigo-900/40 text-xs text-slate-300">
        <h3 className="text-sm font-bold text-indigo-300 mb-2 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          Les 3 erreurs classiques des débutants à éviter :
        </h3>
        <ul className="space-y-2 list-disc list-inside leading-relaxed text-slate-300">
          <li>
            <strong>Vouloir fine-tuner trop tôt :</strong> Dans 90% des cas, un prompt bien rédigé avec du Few-Shot ou un système RAG surpasse un modèle fine-tuné à moindre coût.
          </li>
          <li>
            <strong>Oublier de borner la température :</strong> Laisser une température par défaut de 1.0 sur de l'extraction de code ou du JSON produit des erreurs de parsing aléatoires.
          </li>
          <li>
            <strong>Exposer les clés API dans le client :</strong> Vos clés d'API (Gemini, OpenAI, etc.) doivent toujours résider sur un serveur backend ou dans des secrets Colab sécurisés, jamais dans du code frontend public !
          </li>
        </ul>
      </div>
    </div>
  );
};
