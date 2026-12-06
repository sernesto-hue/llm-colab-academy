import React, { useState } from 'react';
import { Terminal, Copy, Check, Download, ExternalLink, Sparkles, Code2, BookOpen } from 'lucide-react';

const RECIPES = [
  {
    id: 'free-qwen',
    title: '🟢 100% Gratuit Sans Clé API (Qwen 2.5)',
    lib: 'Hugging Face Transformers (Zéro Clé)',
    description: 'Modèle de langage puissant exécuté directement et gratuitement en mémoire sur Colab sans aucune clé API ni inscription.',
    code: `# ==============================================================
# Google Colab : 100% GRATUIT & SANS CLÉ API (Qwen 2.5 0.5B Instruct)
# Ce code s'exécute directement sur le GPU T4 gratuit ou CPU de Colab !
# ==============================================================

# 1. Google Colab a déjà PyTorch installé. On installe uniquement transformers :
!pip install -q transformers

from transformers import pipeline

print("⏳ Chargement du modèle gratuit en mémoire (aucun compte requis)...")

# 2. Pipeline de génération sans clé API
generator = pipeline(
    "text-generation",
    model="Qwen/Qwen2.5-0.5B-Instruct",
    device_map="auto"
)

# 3. Message envoyé au modèle
messages = [
    {"role": "system", "content": "Tu es un assistant IA pédagogique et concis."},
    {"role": "user", "content": "Donne-moi 3 conseils indispensables pour débuter avec les LLM en 2026."}
]

# 4. Génération de la réponse
output = generator(messages, max_new_tokens=150, temperature=0.7)

print("\\n--- RÉPONSE DU MODÈLE GRATUIT (SANS CLÉ API) ---")
print(output[0]["generated_text"][-1]["content"])`,
  },
  {
    id: 'free-rag',
    title: '🟢 RAG 100% Gratuit Sans Clé API (MiniLM + Qwen)',
    lib: 'Sentence-Transformers & Qwen (Zéro Clé)',
    description: 'Pipeline RAG complet avec embeddings locaux et synthèse par LLM sans aucune clé API.',
    code: `# ==============================================================
# Google Colab : RAG 100% GRATUIT & SANS CLÉ API
# Embeddings locaux multilingues + Modèle de génération gratuit
# ==============================================================

!pip install -q sentence-transformers numpy transformers torch

from sentence_transformers import SentenceTransformer
from transformers import pipeline
import numpy as np

# 1. Base documentaire
documents = [
    "La politique interne accorde 2 jours de télétravail par semaine (mardi et jeudi). Horaires : 10h-16h.",
    "Le remboursement de l'abonnement transport est pris en charge à 75% ou 500 € pour le vélo.",
    "L'accès au cluster GPU d'IA nécessite un ticket Jira AI-REQ avec un quota de 48h par session."
]

# 2. Modèle d'embeddings gratuit et local (aucun compte ni clé)
embedder = SentenceTransformer("paraphrase-multilingual-MiniLM-L12-v2")
doc_embeddings = embedder.encode(documents)

# 3. Question posée
query = "Combien de jours par semaine puis-je télétravailler et quels sont les horaires ?"
query_embedding = embedder.encode(query)

# 4. Recherche par similarité cosinus (maths pures)
scores = np.dot(doc_embeddings, query_embedding) / (
    np.linalg.norm(doc_embeddings, axis=1) * np.linalg.norm(query_embedding)
)
meilleur_doc = documents[np.argmax(scores)]

# 5. Synthèse par LLM gratuit en mémoire
generator = pipeline("text-generation", model="Qwen/Qwen2.5-0.5B-Instruct", device_map="auto")
prompt = f"Tu es assistant RH. Réponds d'après cette source : {meilleur_doc}\\nQuestion: {query}\\nRéponse:"

output = generator(prompt, max_new_tokens=80, temperature=0.2)
print("--- RÉPONSE RAG (100% SANS CLÉ API) ---")
print(output[0]["generated_text"].split("Réponse:")[-1].strip())`,
  },
  {
    id: 'starter',
    title: '☁️ Modèle Cloud API (Gemini 3.8 Flash)',
    lib: 'Google GenAI SDK (Avec Clé)',
    description: 'Appel API ultra-rapide si vous disposez d\'une clé API Gemini.',
    code: `# ==============================================================
# Google Colab : Appel API Cloud Gemini 3.8 Flash
# ==============================================================

!pip install -q -U google-genai

import os
from google import genai

client = genai.Client()

response = client.models.generateContent(
    model="gemini-3.8-flash",
    contents="Donne-moi 3 conseils indispensables pour débuter dans l'IA en 2026.",
    config={"temperature": 0.7}
)

print("--- RÉPONSE DU MODÈLE CLOUD ---")
print(response.text)`,
  },
  {
    id: 'structured-json',
    title: 'Extraction JSON Strict avec Pydantic',
    lib: 'Pydantic & Gemini',
    description: 'Forcer la structure de sortie sous forme de schéma JSON typé sans aucune erreur de syntaxe.',
    code: `# ==============================================================
# Google Colab : Sortie JSON Garantie Typée Pydantic
# ==============================================================

!pip install -q -U google-genai pydantic

from google import genai
from google.genai import types
from pydantic import BaseModel, Field
from typing import List

# 1. Définition du schéma de données attendu
class Competence(BaseModel):
    nom: str
    niveau: str = Field(description="'debutant', 'intermediaire', ou 'expert'")

class ProfilCandidat(BaseModel):
    nom_complet: str
    annees_experience: int
    poste_vise: str
    competences_cles: List[Competence]
    pretention_salariale_k_euros: float

# 2. Texte non structuré (CV ou lettre)
cv_texte = """
Candidature de Sophie Bernard, développeuse backend depuis 6 ans.
Je maîtrise Python au niveau expert, Docker et Kubernetes au niveau intermédiaire,
et j'ai débuté l'ingénierie des prompts LLM récemment.
Je vise un rôle de Senior Backend Engineer pour un salaire souhaité de 65 k€.
"""

client = genai.Client()
response = client.models.generateContent(
    model="gemini-3.8-flash",
    contents=f"Analyse ce profil et extrait les données :\\n{cv_texte}",
    config=types.GenerateContentConfig(
        response_mime_type="application/json",
        response_schema=ProfilCandidat,
    ),
)

print("Sortie JSON 100% conforme au schéma :")
print(response.text)`,
  },
  {
    id: 'lora-training',
    title: 'Fine-Tuning LoRA / PEFT sur Colab (GPU T4)',
    lib: 'Hugging Face PEFT & TRL',
    description: 'Code prêt pour adapter un modèle en n\'entraînant que 0.5% des paramètres sur un GPU gratuit.',
    code: `# ==============================================================
# Google Colab : Script de préparation Fine-Tuning LoRA (PEFT)
# Assurez-vous d'activer un GPU T4 dans Colab (Exécution > Modifier le type d'exécution > T4 GPU)
# ==============================================================

!pip install -q -U transformers datasets peft accelerate bitsandbytes trl

import torch
from peft import LoraConfig, get_peft_model, TaskType
from transformers import AutoTokenizer, AutoModelForCausalLM, BitsAndBytesConfig

model_id = "meta-llama/Llama-3.2-1B-Instruct" # Modèle compact idéal pour débuter

# 1. Quantification 4-bits pour faire tenir le modèle en VRAM (QLoRA)
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.float16
)

print("Chargement de la configuration LoRA...")

# 2. Configuration des matrices LoRA
peft_config = LoraConfig(
    task_type=TaskType.CAUSAL_LM,
    r=16,                  # Rang de bas niveau
    lora_alpha=32,         # Facteur multiplicateur
    lora_dropout=0.05,     # Régularisation
    target_modules=["q_proj", "v_proj"] # Couches d'attention
)

print("Configuration prête ! Vous pouvez lancer le SFTTrainer avec vos données.")`,
  },
];

export const CodeGenerator: React.FC = () => {
  const [selectedRecipeIdx, setSelectedRecipeIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const recipe = RECIPES[selectedRecipeIdx];

  const handleCopy = () => {
    navigator.clipboard.writeText(recipe.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openInColab = () => {
    window.open('https://colab.research.google.com/#create=true', '_blank');
  };

  const downloadScript = () => {
    const blob = new Blob([recipe.code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${recipe.id}_script.py`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="my-6 rounded-2xl border border-slate-700/70 bg-gradient-to-br from-slate-900/90 to-slate-950/90 p-5 shadow-2xl backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              Générateur de Scripts Colab Clé en Main
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-normal">
                Prêt à coller
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Choisissez un cas d'usage et obtenez le code Python complet pour Google Colab
            </p>
          </div>
        </div>

        <button
          onClick={openInColab}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-medium transition self-start sm:self-auto"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Créer un Colab vierge</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 my-4">
        {RECIPES.map((r, idx) => (
          <button
            key={r.id}
            onClick={() => setSelectedRecipeIdx(idx)}
            className={`px-3 py-2 rounded-xl text-xs font-medium border text-left transition ${
              selectedRecipeIdx === idx
                ? 'bg-blue-600/30 border-blue-500 text-blue-200 shadow-md'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <div className="font-semibold">{r.title}</div>
            <div className="text-[10px] text-slate-500 font-mono mt-0.5">{r.lib}</div>
          </button>
        ))}
      </div>

      {/* Selected Recipe Description & Actions */}
      <div className="flex items-center justify-between p-3 bg-slate-950/70 rounded-xl border border-slate-800 mb-3 text-xs">
        <span className="text-slate-300">{recipe.description}</span>
        <div className="flex items-center space-x-2">
          <button
            onClick={downloadScript}
            className="flex items-center space-x-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Télécharger .py</span>
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copié !' : 'Copier'}</span>
          </button>
        </div>
      </div>

      {/* Code Viewer */}
      <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-slate-200 overflow-x-auto max-h-96">
        <pre className="leading-relaxed">
          <code>{recipe.code}</code>
        </pre>
      </div>
    </div>
  );
};
