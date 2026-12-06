import React, { useState, useMemo } from 'react';
import { Sliders, Sparkles, RefreshCw, Flame, Brain, HelpCircle, Calculator } from 'lucide-react';
import { MathBlock } from './MathView';

interface CandidateToken {
  word: string;
  baseLogit: number;
  category: 'logique' | 'probable' | 'inhabituel' | 'absurde';
}

const CANDIDATES: CandidateToken[] = [
  { word: 'canapé', baseLogit: 4.8, category: 'logique' },
  { word: 'tapis', baseLogit: 4.1, category: 'probable' },
  { word: 'lit', baseLogit: 3.7, category: 'probable' },
  { word: 'rebord de fenêtre', baseLogit: 2.9, category: 'inhabituel' },
  { word: 'clavier d\'ordinateur', baseLogit: 2.3, category: 'inhabituel' },
  { word: 'nuage', baseLogit: 0.8, category: 'absurde' },
  { word: 'triangle rectangle', baseLogit: -0.5, category: 'absurde' },
];

interface DistributionItem extends CandidateToken {
  prob: number;
  percentage: number;
  isFilteredByTopK: boolean;
  isFilteredByTopP: boolean;
}

export const TemperatureSimulator: React.FC = () => {
  const [temperature, setTemperature] = useState<number>(0.7);
  const [topP, setTopP] = useState<number>(0.95);
  const [topK, setTopK] = useState<number>(5);
  const [sampleHistory, setSampleHistory] = useState<string[]>([]);

  const promptPrefix = "Le chat dort paisiblement sur le...";

  // Calculate Softmax with Temperature
  const distribution: DistributionItem[] = useMemo(() => {
    const T = Math.max(0.01, temperature);
    // Exponentiate with temperature scale
    const expValues = CANDIDATES.map((c) => Math.exp(c.baseLogit / T));
    const sumExp = expValues.reduce((a, b) => a + b, 0);
    
    const sorted = CANDIDATES.map((c, i) => ({
      ...c,
      prob: expValues[i] / sumExp,
      percentage: ((expValues[i] / sumExp) * 100),
    })).sort((a, b) => b.prob - a.prob);

    let cumsum = 0;
    return sorted.map((item, index) => {
      cumsum += item.prob;
      return {
        ...item,
        isFilteredByTopK: index >= topK,
        isFilteredByTopP: cumsum > topP && cumsum - item.prob > 0.001,
      };
    });
  }, [temperature, topP, topK]);

  const handleSample = () => {
    // Weighted random selection based on current probabilities
    const validCandidates = distribution.filter((d) => !d.isFilteredByTopK && !d.isFilteredByTopP);
    if (validCandidates.length === 0) return;

    const totalValidWeight = validCandidates.reduce((acc, c) => acc + c.prob, 0);
    const rand = Math.random() * totalValidWeight;
    let acc = 0;
    let chosen = validCandidates[0];

    for (const c of validCandidates) {
      acc += c.prob;
      if (rand <= acc) {
        chosen = c;
        break;
      }
    }

    setSampleHistory((prev) => [chosen.word, ...prev.slice(0, 4)]);
  };

  const getTemperatureBadge = (temp: number) => {
    if (temp <= 0.2) return { label: 'Déterministe (Greedy)', color: 'text-blue-400 bg-blue-500/10 border-blue-500/30' };
    if (temp <= 0.8) return { label: 'Équilibré (Standard)', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' };
    if (temp <= 1.3) return { label: 'Créatif / Romancé', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' };
    return { label: 'Chaotique / Risqué', color: 'text-rose-400 bg-rose-500/10 border-rose-500/30' };
  };

  const badge = getTemperatureBadge(temperature);

  return (
    <div className="my-6 rounded-2xl border border-slate-700/70 bg-gradient-to-br from-slate-900/90 to-slate-950/90 p-5 shadow-2xl backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-lg bg-amber-600/20 text-amber-400 border border-amber-500/30">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              Simulateur Visuel de Température & Softmax
              <span className={`text-[11px] px-2 py-0.5 rounded-full border font-normal ${badge.color}`}>
                {badge.label}
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Découvrez concrètement l'impact mathématique de la température sur le choix du prochain mot
            </p>
          </div>
        </div>

        <button
          onClick={handleSample}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium shadow transition self-start sm:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Tirer un token au sort</span>
        </button>
      </div>

      {/* Prefix Context */}
      <div className="my-4 p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-xs text-slate-300">
        <span className="text-slate-500 uppercase font-bold text-[10px] tracking-wider block mb-1">
          Début de phrase donné au modèle :
        </span>
        <span className="font-serif text-sm text-amber-200">"{promptPrefix}"</span>
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5 p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
        {/* Temperature */}
        <div>
          <div className="flex justify-between items-center text-xs mb-1">
            <span className="text-slate-300 font-medium flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-400" /> Température (T)
            </span>
            <span className="font-mono text-amber-300 font-bold">{temperature.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="1.8"
            step="0.05"
            value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>0.05 (Rigide)</span>
            <span>0.7 (Normal)</span>
            <span>1.8 (Fou)</span>
          </div>
        </div>

        {/* Top-P */}
        <div>
          <div className="flex justify-between items-center text-xs mb-1">
            <span className="text-slate-300 font-medium flex items-center gap-1">
              <Brain className="w-3.5 h-3.5 text-indigo-400" /> Top-P (Nucleus)
            </span>
            <span className="font-mono text-indigo-300 font-bold">{topP.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.3"
            max="1.0"
            step="0.05"
            value={topP}
            onChange={(e) => setTopP(parseFloat(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>0.3 (Sélectif)</span>
            <span>0.95 (Standard)</span>
            <span>1.0 (Tous)</span>
          </div>
        </div>

        {/* Top-K */}
        <div>
          <div className="flex justify-between items-center text-xs mb-1">
            <span className="text-slate-300 font-medium flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5 text-emerald-400" /> Top-K
            </span>
            <span className="font-mono text-emerald-300 font-bold">{topK}</span>
          </div>
          <input
            type="range"
            min="1"
            max="7"
            step="1"
            value={topK}
            onChange={(e) => setTopK(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>K = 1</span>
            <span>K = 5</span>
            <span>K = 7</span>
          </div>
        </div>
      </div>

      {/* Distribution Bars */}
      <div className="space-y-2.5">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
          <span>Distribution des probabilités pour le prochain mot :</span>
          <div className="flex items-center space-x-1.5 text-xs font-normal normal-case">
            <span className="text-slate-400 text-[11px]">Formule Softmax :</span>
            <MathBlock math="P(w_i) = \frac{e^{z_i / T}}{\sum_j e^{z_j / T}}" block={false} />
          </div>
        </div>

        {distribution.map((item, idx) => {
          const isFiltered = item.isFilteredByTopK || item.isFilteredByTopP;
          return (
            <div
              key={idx}
              className={`p-2.5 rounded-xl border transition ${
                isFiltered
                  ? 'bg-slate-900/30 border-slate-800/40 opacity-40'
                  : 'bg-slate-900/80 border-slate-700/60 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-slate-400 text-[11px]">#{idx + 1}</span>
                  <span className="font-semibold text-slate-100 font-mono text-sm">
                    "{item.word}"
                  </span>
                  {isFiltered && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-red-950 text-red-400 border border-red-800/50">
                      Éliminé par {item.isFilteredByTopK ? 'Top-K' : 'Top-P'}
                    </span>
                  )}
                </div>
                <div className="font-mono text-xs font-bold text-slate-200">
                  {item.percentage.toFixed(1)}%
                </div>
              </div>

              {/* Bar */}
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    idx === 0
                      ? 'bg-gradient-to-r from-amber-500 to-amber-300'
                      : idx === 1
                      ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                      : 'bg-gradient-to-r from-indigo-500 to-indigo-400'
                  }`}
                  style={{ width: `${Math.min(100, Math.max(1, item.percentage))}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Sample History */}
      {sampleHistory.length > 0 && (
        <div className="mt-4 p-3 bg-slate-950/80 rounded-xl border border-indigo-900/40 text-xs">
          <span className="text-slate-400 font-medium">Derniers tirages aléatoires au sort : </span>
          <div className="inline-flex gap-1.5 ml-2">
            {sampleHistory.map((s, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono"
              >
                "{s}"
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
