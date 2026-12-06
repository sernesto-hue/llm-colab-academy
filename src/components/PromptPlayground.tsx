import React, { useState } from 'react';
import { Sparkles, ArrowRight, RefreshCw, CheckCircle2, Split, Send } from 'lucide-react';

export const PromptPlayground: React.FC = () => {
  const [mode, setMode] = useState<'single' | 'ab'>('ab');
  const [promptA, setPromptA] = useState("Résume ce que fait un ingénieur IA.");
  const [promptB, setPromptB] = useState(
`Tu es le directeur technique d'une entreprise d'IA de premier plan.
Résume les responsabilités d'un ingénieur IA sous forme de liste à puces structurée en 3 catégories :
1. Architecture & Modèles
2. Pipelines de Données & MLOps
3. Éthique & Sécurité

Contrainte : 2 phrases percutantes par catégorie maximum. Évite le jargon creux.`
  );

  const [resA, setResA] = useState<string | null>(null);
  const [resB, setResB] = useState<string | null>(null);
  const [isLoadingA, setIsLoadingA] = useState(false);
  const [isLoadingB, setIsLoadingB] = useState(false);

  const executePrompt = async (prompt: string, setter: (val: string) => void, loadingSetter: (b: boolean) => void) => {
    loadingSetter(true);
    try {
      const res = await fetch('/api/llm/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, temperature: 0.7 }),
      });
      const data = await res.json();
      setter(data.text || data.error || 'Erreur lors de la génération');
    } catch (e: any) {
      setter(`Erreur: ${e.message}`);
    } finally {
      loadingSetter(false);
    }
  };

  const handleRunAB = () => {
    executePrompt(promptA, setResA, setIsLoadingA);
    executePrompt(promptB, setResB, setIsLoadingB);
  };

  return (
    <div className="my-6 rounded-2xl border border-slate-700/70 bg-gradient-to-br from-slate-900/90 to-slate-950/90 p-5 shadow-2xl backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-lg bg-purple-600/20 text-purple-400 border border-purple-500/30">
            <Split className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              Atelier A/B Testing de Prompts (Débutant vs Ingénieur)
            </h3>
            <p className="text-xs text-slate-400">
              Constatez l'écart colossal de qualité entre un prompt vague et un prompt calibré
            </p>
          </div>
        </div>

        <button
          onClick={handleRunAB}
          disabled={isLoadingA || isLoadingB}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium rounded-lg shadow transition disabled:opacity-50"
        >
          {isLoadingA || isLoadingB ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Génération des deux versions...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Lancer le Duel de Prompts</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {/* Prompt A */}
        <div className="flex flex-col rounded-xl bg-slate-950/70 border border-slate-800 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Version A : Prompt Naïf (Vague)
            </span>
            <span className="text-[11px] text-slate-500">Pas de contrainte</span>
          </div>
          <textarea
            rows={4}
            value={promptA}
            onChange={(e) => setPromptA(e.target.value)}
            className="w-full rounded-lg bg-slate-900 border border-slate-700/80 p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500/50"
          />

          <div className="mt-3 flex-1">
            <span className="text-[11px] font-semibold text-slate-400 block mb-1.5 uppercase tracking-wider">
              Résultat obtenu :
            </span>
            <div className="min-h-[140px] p-3 rounded-lg bg-slate-900/60 border border-slate-800/80 text-xs text-slate-300 leading-relaxed overflow-y-auto max-h-56 whitespace-pre-wrap">
              {isLoadingA ? (
                <div className="flex items-center space-x-2 text-slate-500 italic py-4">
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                  <span>Le modèle génère la version A...</span>
                </div>
              ) : resA ? (
                resA
              ) : (
                <span className="text-slate-500 italic text-[11px]">
                  Cliquez sur "Lancer le Duel de Prompts" pour observer le résultat.
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Prompt B */}
        <div className="flex flex-col rounded-xl bg-slate-950/70 border border-purple-500/40 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
              Version B : Prompt Ingénieur (Structuré)
            </span>
            <span className="text-[11px] text-purple-300 bg-purple-500/20 px-1.5 py-0.5 rounded">
              Recommandé
            </span>
          </div>
          <textarea
            rows={4}
            value={promptB}
            onChange={(e) => setPromptB(e.target.value)}
            className="w-full rounded-lg bg-slate-900 border border-slate-700/80 p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500/50 font-mono text-[11px]"
          />

          <div className="mt-3 flex-1">
            <span className="text-[11px] font-semibold text-slate-400 block mb-1.5 uppercase tracking-wider">
              Résultat obtenu :
            </span>
            <div className="min-h-[140px] p-3 rounded-lg bg-slate-900/60 border border-slate-800/80 text-xs text-slate-100 leading-relaxed overflow-y-auto max-h-56 whitespace-pre-wrap">
              {isLoadingB ? (
                <div className="flex items-center space-x-2 text-slate-500 italic py-4">
                  <RefreshCw className="w-4 h-4 animate-spin text-purple-400" />
                  <span>Le modèle génère la version B...</span>
                </div>
              ) : resB ? (
                resB
              ) : (
                <span className="text-slate-500 italic text-[11px]">
                  Cliquez sur "Lancer le Duel de Prompts" pour observer le résultat.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
