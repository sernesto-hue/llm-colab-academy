import React, { useState } from 'react';
import { CheckCircle2, XCircle, Award, RefreshCw, X, ArrowRight, HelpCircle } from 'lucide-react';
import { QuizQuestion } from '../types/curriculum';

interface QuizModalProps {
  questions: QuizQuestion[];
  moduleTitle: string;
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  questions,
  moduleTitle,
  isOpen,
  onClose,
  onComplete,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSelect = (qIdx: number, oIdx: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        score++;
      }
    });
    return score;
  };

  const score = calculateScore();
  const allAnswered = Object.keys(selectedAnswers).length === questions.length;
  const isPerfect = score === questions.length;

  const handleSubmit = () => {
    setIsSubmitted(true);
    if (isPerfect) {
      onComplete();
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Quiz de Validation des Acquis</h3>
              <p className="text-xs text-slate-400">{moduleTitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Questions list */}
        <div className="space-y-6 my-5">
          {questions.map((q, qIdx) => {
            const isUserAnswer = selectedAnswers[qIdx];
            return (
              <div key={qIdx} className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                <div className="font-medium text-slate-100 text-sm mb-3 flex items-start gap-2">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-800 text-[11px] font-bold text-slate-300 shrink-0 mt-0.5">
                    {qIdx + 1}
                  </span>
                  <span>{q.question}</span>
                </div>

                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = isUserAnswer === oIdx;
                    let style = 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850 hover:border-slate-700';

                    if (isSubmitted) {
                      if (oIdx === q.correctAnswer) {
                        style = 'bg-emerald-950/40 border-emerald-500/80 text-emerald-300 font-medium';
                      } else if (isSelected && oIdx !== q.correctAnswer) {
                        style = 'bg-rose-950/40 border-rose-500/80 text-rose-300 line-through';
                      } else {
                        style = 'bg-slate-950 border-slate-900 text-slate-500 opacity-60';
                      }
                    } else if (isSelected) {
                      style = 'bg-indigo-950/40 border-indigo-500 text-indigo-200 font-medium ring-1 ring-indigo-500/40';
                    }

                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleSelect(qIdx, oIdx)}
                        className={`w-full p-3 rounded-lg border text-xs text-left transition flex items-center justify-between ${style}`}
                      >
                        <span>{opt}</span>
                        {isSubmitted && oIdx === q.correctAnswer && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                        )}
                        {isSubmitted && isSelected && oIdx !== q.correctAnswer && (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isSubmitted && (
                  <div className="mt-3 p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                    <strong className="text-indigo-300">Explication : </strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer / Submit */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <div>
            {isSubmitted && (
              <div className="flex items-center space-x-2">
                <span className="text-sm font-bold text-white">
                  Score : {score} / {questions.length}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${isPerfect ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                  {isPerfect ? '🎉 Bravo, module validé !' : 'Revoyez les explications'}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {isSubmitted ? (
              <>
                <button
                  onClick={handleReset}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Recommencer</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow transition"
                >
                  Continuer le cours
                </button>
              </>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!allAnswered}
                className="flex items-center space-x-1.5 px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow transition disabled:opacity-40"
              >
                <span>Valider mes réponses</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
