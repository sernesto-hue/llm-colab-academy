import React, { useState, useEffect } from 'react';
import { Layers, Sparkles, Hash, DollarSign, Info } from 'lucide-react';

interface TokenItem {
  id: number;
  token: string;
  byteLength: number;
  type: string;
}

const PRESETS = [
  {
    label: 'Français courant',
    text: 'Bonjour ! Comment fonctionne le découpage des tokens dans un grand modèle de langage ?',
  },
  {
    label: 'Mots complexes & rares',
    text: 'L\'anticonstitutionnalité et l\'électroencéphalographie décomposent le vocabulaire en sous-mots.',
  },
  {
    label: 'Code Python',
    text: 'def predict_next_token(prompt: str, temperature=0.7):\n    return model.generate(prompt)',
  },
  {
    label: 'Format JSON',
    text: '{"user_id": 4821, "role": "admin", "preferences": ["rag", "fine-tuning"]}',
  },
];

const TOKEN_COLORS = [
  'bg-blue-500/15 border-blue-500/30 text-blue-200 hover:bg-blue-500/25',
  'bg-emerald-500/15 border-emerald-500/30 text-emerald-200 hover:bg-emerald-500/25',
  'bg-purple-500/15 border-purple-500/30 text-purple-200 hover:bg-purple-500/25',
  'bg-amber-500/15 border-amber-500/30 text-amber-200 hover:bg-amber-500/25',
  'bg-rose-500/15 border-rose-500/30 text-rose-200 hover:bg-rose-500/25',
  'bg-cyan-500/15 border-cyan-500/30 text-cyan-200 hover:bg-cyan-500/25',
  'bg-indigo-500/15 border-indigo-500/30 text-indigo-200 hover:bg-indigo-500/25',
];

export const TokenVisualizer: React.FC = () => {
  const [inputText, setInputText] = useState(PRESETS[0].text);
  const [tokens, setTokens] = useState<TokenItem[]>([]);
  const [hoveredToken, setHoveredToken] = useState<TokenItem | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchTokenization = async (text: string) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/llm/tokenize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (res.ok) {
        const data = await res.json();
        setTokens(data.tokens || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTokenization(inputText);
  }, [inputText]);

  const tokenCount = tokens.length;
  const charCount = inputText.length;
  const ratio = tokenCount > 0 ? (charCount / tokenCount).toFixed(1) : '0';
  const estimatedCost = ((tokenCount / 1000000) * 0.1).toFixed(6);

  return (
    <div className="my-6 rounded-2xl border border-slate-700/70 bg-gradient-to-br from-slate-900/90 to-slate-950/90 p-5 shadow-2xl backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              Visualiseur Interactif de Tokens (BPE)
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-normal">
                En direct
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Voyez comment un LLM découpe vos mots en sous-unités numériques
            </p>
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setInputText(p.text)}
              className="text-[11px] px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input area */}
      <div className="mt-4">
        <label className="block text-xs font-medium text-slate-300 mb-1.5">
          Testez votre propre texte ou prompt :
        </label>
        <textarea
          rows={3}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Écrivez ou collez du texte ici pour voir les tokens..."
          className="w-full rounded-xl bg-slate-950/70 border border-slate-700/80 p-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 font-mono"
        />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
        <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50">
          <div className="flex items-center space-x-1.5 text-xs text-slate-400 mb-1">
            <Hash className="w-3.5 h-3.5 text-indigo-400" />
            <span>Tokens totaux</span>
          </div>
          <div className="text-xl font-bold text-white font-mono">{tokenCount}</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50">
          <div className="flex items-center space-x-1.5 text-xs text-slate-400 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Caractères</span>
          </div>
          <div className="text-xl font-bold text-white font-mono">{charCount}</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50">
          <div className="flex items-center space-x-1.5 text-xs text-slate-400 mb-1">
            <Info className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ratio car./token</span>
          </div>
          <div className="text-xl font-bold text-cyan-300 font-mono">{ratio} car/tok</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50">
          <div className="flex items-center space-x-1.5 text-xs text-slate-400 mb-1">
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
            <span>Coût estimé (Flash)</span>
          </div>
          <div className="text-xl font-bold text-emerald-400 font-mono">${estimatedCost}</div>
        </div>
      </div>

      {/* Token Badges Visual Area */}
      <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>Découpage visuel en Tokens :</span>
          {hoveredToken && (
            <span className="text-indigo-400 font-mono normal-case text-xs">
              Token ID: #{hoveredToken.id} | Type: {hoveredToken.type} | Taille: {hoveredToken.byteLength} octets
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 min-h-[60px] p-2 bg-slate-900/60 rounded-lg border border-slate-800/80 font-mono text-sm leading-loose">
          {isLoading ? (
            <span className="text-xs text-slate-500 italic">Calcul de la tokenisation...</span>
          ) : tokens.length === 0 ? (
            <span className="text-xs text-slate-500 italic">Tapez du texte ci-dessus pour observer les tokens</span>
          ) : (
            tokens.map((tok, idx) => {
              const colorClass = TOKEN_COLORS[idx % TOKEN_COLORS.length];
              const isWhitespace = /^\s+$/.test(tok.token);
              return (
                <span
                  key={idx}
                  onMouseEnter={() => setHoveredToken(tok)}
                  onMouseLeave={() => setHoveredToken(null)}
                  title={`Token #${tok.id} (${tok.type})`}
                  className={`inline-block px-1.5 py-0.5 rounded border text-xs cursor-pointer transition select-all ${colorClass}`}
                >
                  {isWhitespace ? (
                    <span className="opacity-50 text-[10px] bg-slate-800/80 px-1 rounded">␣ espace</span>
                  ) : (
                    tok.token
                  )}
                </span>
              );
            })
          )}
        </div>

        <div className="mt-3 flex items-start space-x-2 text-[11px] text-slate-400 bg-slate-900/40 p-2.5 rounded-lg border border-slate-800">
          <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <span>
            <strong>Pourquoi ce découpage ?</strong> Les mots rares ou longs (ex: "anticonstitutionnalité") sont décomposés en sous-mots préfixés par <code>##</code>. Cela permet au modèle de comprendre le sens morphologique sans faire exploser la taille du dictionnaire !
          </span>
        </div>
      </div>
    </div>
  );
};
