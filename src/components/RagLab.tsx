import React, { useState } from 'react';
import { Database, Search, ArrowRight, CheckCircle2, BookOpen, Sparkles, RefreshCw, FileText } from 'lucide-react';

interface KnowledgeDoc {
  id: string;
  title: string;
  content: string;
  similarityScore?: number;
}

const DEFAULT_DOCS: KnowledgeDoc[] = [
  {
    id: 'doc-1',
    title: 'Politique Horaires & Télétravail 2026',
    content: 'Chaque collaborateur a droit à 2 jours de télétravail par semaine (mardi et jeudi ou selon accord managérial). Les horaires de présence sur site obligatoire sont de 10h à 16h.',
  },
  {
    id: 'doc-2',
    title: 'Remboursement des Frais de Transport',
    content: 'L\'entreprise rembourse à 75% l\'abonnement de transport en commun annuel ou offre un forfait mobilités durables (vélo/covoiturage) à hauteur de 500 € par an.',
  },
  {
    id: 'doc-3',
    title: 'Guide d\'accès au Cluster GPU IA',
    content: 'Pour demander une instance GPU H100 ou A100 sur le cluster interne, remplir le formulaire Jira AI-REQ avec la durée estimée et le nom du projet LLM. Le quota est limité à 48h par session.',
  },
  {
    id: 'doc-4',
    title: 'Procédure Sécurité des Clés API LLM',
    content: 'Les clés API Gemini et OpenAI ne doivent jamais être commitées dans Git ni exposées côté frontend. Utiliser toujours le backend proxy avec variables d\'environnement .env.',
  },
];

const PRESET_QUERIES = [
  'Quels sont les jours autorisés pour le télétravail ?',
  'Comment faire une demande de GPU H100 et quel est le quota ?',
  'Quel est le montant remboursé pour le vélo et les transports ?',
  'A-t-on le droit de mettre une clé API dans le code React frontend ?',
];

export const RagLab: React.FC = () => {
  const [docs, setDocs] = useState<KnowledgeDoc[]>(DEFAULT_DOCS);
  const [query, setQuery] = useState(PRESET_QUERIES[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [ragResult, setRagResult] = useState<any | null>(null);

  const handleRunRag = async (customQuery?: string) => {
    const q = customQuery || query;
    setIsLoading(true);
    try {
      const res = await fetch('/api/llm/rag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, documents: docs }),
      });
      const data = await res.json();
      setRagResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="my-6 rounded-2xl border border-slate-700/70 bg-gradient-to-br from-slate-900/90 to-slate-950/90 p-5 shadow-2xl backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-lg bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              Laboratoire RAG en Direct (Recherche Vectorielle + Synthèse)
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-normal">
                Simulateur temps réel
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Observez comment le LLM extrait la vérité factuelle de documents privés sans halluciner
            </p>
          </div>
        </div>
      </div>

      {/* Knowledge Base preview */}
      <div className="mt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" /> Base de Documents Privés ({docs.length} fiches)
          </span>
          <span className="text-[11px] text-slate-400">Index vectoriel simulé</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-48 overflow-y-auto pr-1">
          {docs.map((d) => (
            <div key={d.id} className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-emerald-300 truncate">{d.title}</span>
                <span className="text-[10px] text-slate-500 font-mono">[{d.id}]</span>
              </div>
              <p className="text-slate-300 line-clamp-2 leading-relaxed text-[11px]">{d.content}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Query Bar */}
      <div className="mt-5 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
        <div className="text-xs font-medium text-slate-300 mb-2">
          Exemples de questions à poser :
        </div>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {PRESET_QUERIES.map((pq, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuery(pq);
                handleRunRag(pq);
              }}
              className="text-[11px] px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
            >
              {pq}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRunRag()}
              placeholder="Posez une question sur les documents..."
              className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
          <button
            onClick={() => handleRunRag()}
            disabled={isLoading}
            className="flex items-center space-x-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg shadow transition disabled:opacity-50"
          >
            {isLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
            <span>Rechercher & Générer</span>
          </button>
        </div>
      </div>

      {/* RAG Results Visualization */}
      {ragResult && (
        <div className="mt-5 space-y-4">
          {/* Step 1: Retrieval */}
          <div className="p-3.5 bg-slate-900/80 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-300 font-semibold mb-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Étape 1 : Chunks extraits par similarité sémantique (Cosine Score)
              </span>
              <span className="text-[11px] text-slate-400">Top-2 sélectionnés pour le contexte</span>
            </div>

            <div className="space-y-2">
              {ragResult.retrievedDocs?.map((doc: any, i: number) => (
                <div key={i} className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/30 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-emerald-300">
                      Source #{i + 1} : {doc.title} ({doc.id})
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[11px]">
                      Score de similarité : {(doc.similarityScore * 100).toFixed(1)}%
                    </span>
                  </div>
                  <p className="text-slate-200 text-[11px]">{doc.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2: Synthesis */}
          <div className="p-4 bg-slate-950 rounded-xl border border-indigo-900/50">
            <div className="text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Étape 2 : Réponse générée par le LLM augmentée avec les sources
            </div>
            <div className="p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-slate-100 text-xs leading-relaxed whitespace-pre-wrap font-sans">
              {ragResult.answer}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
