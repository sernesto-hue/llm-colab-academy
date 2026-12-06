import React, { useState } from 'react';
import { Wrench, ArrowRight, Check, Code, Play, CheckCircle2, Server, User, Cpu } from 'lucide-react';

const SCENARIOS = [
  {
    id: 'weather',
    title: 'Météo en direct',
    userPrompt: 'Quel temps fait-il actuellement à Marseille et faut-il prendre un parapluie ?',
    functionName: 'obtenir_meteo',
    functionDeclaration: {
      name: 'obtenir_meteo',
      description: 'Récupère la température et les conditions météo actuelles pour une ville donnée.',
      parameters: {
        type: 'OBJECT',
        properties: {
          ville: { type: 'STRING', description: 'Nom de la commune' },
          pays: { type: 'STRING', description: 'Code pays ISO (ex: FR)' },
        },
        required: ['ville'],
      },
    },
    llmCallArgs: { ville: 'Marseille', pays: 'FR' },
    mockServerOutput: {
      temperature_celsius: 21,
      meteo: 'Ensoleillé avec léger mistral',
      precipitations_pourcent: 0,
      vitesse_vent_kmh: 35,
    },
    finalResponse:
      'À Marseille, il fait actuellement 21°C avec un ciel parfaitement ensoleillé et un léger mistral (35 km/h). Le risque de pluie est nul (0%), vous n\'avez donc absolument pas besoin de prendre un parapluie !',
  },
  {
    id: 'finance',
    title: 'Calculateur financier',
    userPrompt: 'Combien me coûtera par mois un emprunt de 180 000 € sur 15 ans avec un taux de 3.5% ?',
    functionName: 'calculer_mensualite_pret',
    functionDeclaration: {
      name: 'calculer_mensualite_pret',
      description: 'Calcule l\'échéance mensuelle exacte d\'un crédit amortissable.',
      parameters: {
        type: 'OBJECT',
        properties: {
          capital: { type: 'NUMBER', description: 'Montant emprunté en euros' },
          duree_annees: { type: 'INTEGER', description: 'Nombre d\'années' },
          taux_annuel: { type: 'NUMBER', description: 'Taux annuel en pourcentage' },
        },
        required: ['capital', 'duree_annees', 'taux_annuel'],
      },
    },
    llmCallArgs: { capital: 180000, duree_annees: 15, taux_annuel: 3.5 },
    mockServerOutput: {
      mensualite_euros: 1286.96,
      cout_total_credit: 231652.8,
      interets_totaux: 51652.8,
    },
    finalResponse:
      'Pour un emprunt de 180 000 € sur 15 ans à un taux de 3.5%, votre mensualité sera de 1 286,96 € par mois. Le coût total des intérêts s\'élèvera à 51 652,80 €, portant le remboursement total à 231 652,80 €.',
  },
];

export const FunctionCallingDemo: React.FC = () => {
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const scenario = SCENARIOS[selectedScenarioIdx];

  const handleStep = (step: number) => {
    setActiveStep(step);
  };

  const handleAutoRun = async () => {
    setIsAutoPlaying(true);
    setActiveStep(1);
    await new Promise((r) => setTimeout(r, 900));
    setActiveStep(2);
    await new Promise((r) => setTimeout(r, 1100));
    setActiveStep(3);
    await new Promise((r) => setTimeout(r, 1000));
    setActiveStep(4);
    setIsAutoPlaying(false);
  };

  return (
    <div className="my-6 rounded-2xl border border-slate-700/70 bg-gradient-to-br from-slate-900/90 to-slate-950/90 p-5 shadow-2xl backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-lg bg-cyan-600/20 text-cyan-400 border border-cyan-500/30">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              Simulateur de Cycle Function Calling (Tool Use)
            </h3>
            <p className="text-xs text-slate-400">
              Visualisez le dialogue sécurisé entre l'utilisateur, le LLM et votre backend
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {SCENARIOS.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => {
                setSelectedScenarioIdx(idx);
                setActiveStep(1);
              }}
              className={`text-xs px-2.5 py-1.5 rounded-lg border transition ${
                selectedScenarioIdx === idx
                  ? 'bg-cyan-600/30 border-cyan-500/50 text-cyan-200 font-medium'
                  : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              {s.title}
            </button>
          ))}
          <button
            onClick={handleAutoRun}
            disabled={isAutoPlaying}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium shadow transition disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Dérouler le cycle</span>
          </button>
        </div>
      </div>

      {/* 4 Step Timeline */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 my-5">
        {[
          { step: 1, title: '1. Question', icon: User, desc: 'L\'utilisateur demande' },
          { step: 2, title: '2. Détection Tool', icon: Cpu, desc: 'Le LLM émet le JSON' },
          { step: 3, title: '3. Exécution API', icon: Server, desc: 'Votre serveur exécute' },
          { step: 4, title: '4. Synthèse Finale', icon: SparklesIcon, desc: 'Réponse humaine' },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeStep === item.step;
          const isPassed = activeStep > item.step;
          return (
            <button
              key={item.step}
              onClick={() => handleStep(item.step)}
              className={`p-3 rounded-xl border text-left transition ${
                isActive
                  ? 'bg-cyan-950/40 border-cyan-500 text-cyan-300 ring-2 ring-cyan-500/20'
                  : isPassed
                  ? 'bg-slate-900/80 border-slate-700/80 text-slate-300'
                  : 'bg-slate-950/40 border-slate-800 text-slate-500'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span>{item.title}</span>
                {isPassed && <Check className="w-3.5 h-3.5 text-emerald-400" />}
              </div>
              <div className="text-[11px] text-slate-400 font-sans">{item.desc}</div>
            </button>
          );
        })}
      </div>

      {/* Current Step Content Box */}
      <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 font-mono text-xs">
        {activeStep === 1 && (
          <div>
            <div className="flex items-center space-x-2 text-slate-400 mb-2 font-sans text-xs uppercase tracking-wider">
              <User className="w-4 h-4 text-cyan-400" />
              <span>Entrée utilisateur (Prompt) :</span>
            </div>
            <div className="p-3 bg-slate-900 rounded-lg text-slate-100 font-sans text-sm">
              "{scenario.userPrompt}"
            </div>
          </div>
        )}

        {activeStep === 2 && (
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 mb-2 font-sans text-xs uppercase tracking-wider">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Le modèle LLM choisit la fonction & remplit les arguments :</span>
            </div>
            <pre className="p-3 bg-slate-900 rounded-lg text-cyan-300 overflow-x-auto">
{`// Intent renvoyé par le LLM (FunctionCall)
{
  "functionCall": {
    "name": "${scenario.functionName}",
    "args": ${JSON.stringify(scenario.llmCallArgs, null, 2)}
  }
}`}
            </pre>
          </div>
        )}

        {activeStep === 3 && (
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 mb-2 font-sans text-xs uppercase tracking-wider">
              <Server className="w-4 h-4 text-emerald-400" />
              <span>Votre serveur exécute la fonction et renvoie le payload :</span>
            </div>
            <pre className="p-3 bg-slate-900 rounded-lg text-emerald-300 overflow-x-auto">
{`// Payload renvoyé par votre backend Python/Node (FunctionResponse)
{
  "functionResponse": {
    "name": "${scenario.functionName}",
    "response": ${JSON.stringify(scenario.mockServerOutput, null, 2)}
  }
}`}
            </pre>
          </div>
        )}

        {activeStep === 4 && (
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 mb-2 font-sans text-xs uppercase tracking-wider">
              <SparklesIcon className="w-4 h-4 text-indigo-400" />
              <span>Synthèse finale formulée par le LLM pour l'utilisateur :</span>
            </div>
            <div className="p-3 bg-slate-900 rounded-lg text-slate-100 font-sans text-sm leading-relaxed border-l-4 border-indigo-500">
              {scenario.finalResponse}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function SparklesIcon(props: any) {
  return <CheckCircle2 {...props} />;
}
