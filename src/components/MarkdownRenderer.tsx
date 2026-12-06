import React from 'react';
import { MathBlock } from './MathView';
import { Calculator, Info, HelpCircle } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
}

// Well-known math formula explanations for beginner learners
const MATH_LEGENDS: Record<string, { title: string; vars: Array<{ sym: string; name: string; desc: string }> }> = {
  autorégression: {
    title: 'Décodage de la formule d\'Autorégression',
    vars: [
      { sym: 'P(...)', name: 'Probabilité', desc: 'Score calculé par le réseau de neurones entre 0 et 1 (100%).' },
      { sym: 'token_t', name: 'Prochain token', desc: 'Le mot ou sous-mot que le modèle va écrire à l\'étape t.' },
      { sym: '\\mid', name: 'Conditionné par ("sachant que")', desc: 'Signifie que la prédiction dépend entièrement de ce qui précède.' },
      { sym: 'token_1, \\dots', name: 'Historique du contexte', desc: 'L\'ensemble de tous les tokens déjà écrits dans le prompt et les réponses.' },
    ],
  },
  softmax: {
    title: 'Décodage de la formule Softmax avec Température',
    vars: [
      { sym: 'P(w_i)', name: 'Probabilité du mot i', desc: 'La chance finale que le mot w_i soit sélectionné pour être affiché.' },
      { sym: 'z_i', name: 'Logit brut', desc: 'Le score brut (non borné) calculé par la dernière couche de neurones.' },
      { sym: 'T', name: 'Température', desc: 'Paramètre diviseur. Si T tend vers 0, le plus grand logit écrase tous les autres. Si T est élevé, les scores s\'égalisent.' },
      { sym: 'e^{z/T}', name: 'Exponentielle', desc: 'Transforme les nombres en valeurs positives tout en accentuant les écarts.' },
      { sym: '\\sum', name: 'Somme de normalisation', desc: 'Additionne tous les termes pour que le total des probabilités soit exactement 100% (1.0).' },
    ],
  },
  cosinus: {
    title: 'Décodage de la Similarité Cosinus (RAG)',
    vars: [
      { sym: '\\cos(\\theta)', name: 'Cosinus de l\'angle', desc: 'Mesure l\'alignement entre 2 vecteurs (1 = sens identique, 0 = aucun rapport).' },
      { sym: 'A \\cdot B', name: 'Produit scalaire', desc: 'Multiplication composante par composante des embeddings de la question et du document.' },
      { sym: '\\|A\\|, \\|B\\|', name: 'Normes euclidiennes', desc: 'La longueur géométrique des vecteurs servant à normaliser le calcul.' },
    ],
  },
  lora: {
    title: 'Décodage de la formule LoRA (Low-Rank Adaptation)',
    vars: [
      { sym: 'W_0', name: 'Poids originaux', desc: 'La matrice géante de milliards de paramètres du modèle de base (complètement gelée en mémoire).' },
      { sym: '\\Delta W', name: 'Mise à jour apprise', desc: 'Le savoir spécifique appris pendant le fine-tuning.' },
      { sym: 'B \\times A', name: 'Matrices miniatures', desc: 'Deux petites matrices de bas rang r (ex: r=8 ou 16) au lieu de d=4096, réduisant la VRAM requise de 90%.' },
    ],
  },
};

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // Split content into blocks by double line-break
  const rawBlocks = content.split(/\n\n+/);

  const renderInlineFormatted = (text: string) => {
    // Process inline math $...$ first
    const mathSegments = text.split(/\$(.*?)\$/g);
    
    return mathSegments.map((segment, mIdx) => {
      // Odd indices are math
      if (mIdx % 2 === 1) {
        return <MathBlock key={mIdx} math={segment} block={false} />;
      }

      // Format bold **text**, code `code`, and italics *text*
      const parts = segment.split(/(\*\*.*?\*\*|`.*?`|\*.*?\*)/g);
      return (
        <span key={mIdx}>
          {parts.map((p, pIdx) => {
            if (p.startsWith('**') && p.endsWith('**')) {
              return (
                <strong key={pIdx} className="font-semibold text-white">
                  {p.slice(2, -2)}
                </strong>
              );
            }
            if (p.startsWith('`') && p.endsWith('`')) {
              return (
                <code
                  key={pIdx}
                  className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono text-[12px] border border-slate-700/60"
                >
                  {p.slice(1, -1)}
                </code>
              );
            }
            if (p.startsWith('*') && p.endsWith('*')) {
              return (
                <em key={pIdx} className="italic text-indigo-200">
                  {p.slice(1, -1)}
                </em>
              );
            }
            return p;
          })}
        </span>
      );
    });
  };

  return (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      {rawBlocks.map((block, idx) => {
        const trimmed = block.trim();

        // 1. Check if block contains Block Math: $$...$$
        if (trimmed.includes('$$')) {
          const parts = trimmed.split(/\$\$(.*?)\$\$/gs);
          return (
            <div key={idx} className="space-y-3">
              {parts.map((part, pIdx) => {
                // Odd index is math equation inside $$...$$
                if (pIdx % 2 === 1) {
                  const formula = part.trim();
                  
                  // Match legend
                  let legendKey = '';
                  if (formula.includes('\\text{token}_t')) legendKey = 'autorégression';
                  else if (formula.includes('z_i / T') || formula.includes('softmax')) legendKey = 'softmax';
                  else if (formula.includes('\\cos') || formula.includes('\\cdot')) legendKey = 'cosinus';
                  else if (formula.includes('\\Delta W') || formula.includes('B \\times A')) legendKey = 'lora';

                  const legend = legendKey ? MATH_LEGENDS[legendKey] : null;

                  return (
                    <div key={pIdx} className="my-5 rounded-2xl bg-slate-950/90 border border-slate-800 p-4 shadow-lg">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-800/80 mb-3 text-xs">
                        <span className="flex items-center gap-1.5 font-mono text-indigo-400 font-semibold uppercase tracking-wider">
                          <Calculator className="w-3.5 h-3.5" />
                          Formule Mathématique Officielle
                        </span>
                        <span className="text-[11px] text-slate-500 font-mono">KaTeX / TeX Typographie</span>
                      </div>

                      {/* The rendered equation */}
                      <div className="py-4 px-3 bg-slate-900/80 rounded-xl border border-slate-800/90 overflow-x-auto flex justify-center text-slate-50 text-base md:text-lg">
                        <MathBlock math={formula} block={true} />
                      </div>

                      {/* Formula Symbol Decoder Legend for Beginners */}
                      {legend && (
                        <div className="mt-3.5 pt-3 border-t border-slate-800/70">
                          <div className="flex items-center space-x-1.5 text-xs font-semibold text-amber-300 mb-2">
                            <Info className="w-3.5 h-3.5 text-amber-400" />
                            <span>{legend.title} :</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            {legend.vars.map((v, vIdx) => (
                              <div key={vIdx} className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-[11px]">
                                <div className="flex items-center space-x-1.5 mb-1">
                                  <MathBlock math={v.sym} block={false} className="bg-slate-800 border-slate-700 px-1 py-0.5 text-indigo-300" />
                                  <span className="font-semibold text-slate-200">({v.name}) :</span>
                                </div>
                                <p className="text-slate-400 leading-snug">{v.desc}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                // Even index is surrounding regular text
                if (!part.trim()) return null;
                return (
                  <p key={pIdx} className="text-slate-200 text-xs md:text-sm leading-relaxed">
                    {renderInlineFormatted(part.trim())}
                  </p>
                );
              })}
            </div>
          );
        }

        // 2. Headings: ###
        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={idx} className="text-base font-bold text-indigo-200 mt-6 mb-2 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-indigo-500 rounded-full" />
              {renderInlineFormatted(trimmed.replace('### ', ''))}
            </h3>
          );
        }

        // 3. Blockquotes: >
        if (trimmed.startsWith('> ')) {
          return (
            <blockquote
              key={idx}
              className="border-l-4 border-amber-400 bg-amber-500/10 p-3.5 rounded-r-xl text-amber-200 text-xs my-3 leading-relaxed shadow-sm"
            >
              {renderInlineFormatted(trimmed.replace(/^> /gm, ''))}
            </blockquote>
          );
        }

        // 4. Markdown Table: | col | col |
        if (trimmed.startsWith('|') && trimmed.includes('\n|')) {
          const lines = trimmed.split('\n').filter(l => l.trim().startsWith('|'));
          if (lines.length >= 2) {
            const headers = lines[0].split('|').map(c => c.trim()).filter(Boolean);
            const bodyRows = lines.slice(2).map(r => r.split('|').map(c => c.trim()).filter(Boolean));

            return (
              <div key={idx} className="my-5 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/70 shadow">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-900/80 text-slate-300 font-semibold font-mono">
                      {headers.map((h, hIdx) => (
                        <th key={hIdx} className="p-3">
                          {renderInlineFormatted(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {bodyRows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-900/40 transition">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="p-3 text-slate-300">
                            {renderInlineFormatted(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
        }

        // 5. Lists: - item or 1. item
        if (trimmed.startsWith('- ') || /^\d+\.\s/.test(trimmed)) {
          const listLines = trimmed.split('\n');
          return (
            <ul key={idx} className="space-y-1.5 pl-2 text-slate-300 text-xs md:text-sm">
              {listLines.map((line, lIdx) => (
                <li key={lIdx} className="flex items-start space-x-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                  <span className="leading-relaxed">
                    {renderInlineFormatted(line.replace(/^[-\d.]+\s*/, ''))}
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        // 6. Regular paragraph with possible inline math $...$
        return (
          <p key={idx} className="text-slate-200 text-xs md:text-sm leading-relaxed">
            {renderInlineFormatted(trimmed)}
          </p>
        );
      })}
    </div>
  );
};
