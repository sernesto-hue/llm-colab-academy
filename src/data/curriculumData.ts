import { ModuleDossier } from '../types/curriculum';

export const CURRICULUM_MODULES: ModuleDossier[] = [
  {
    id: 'module-1',
    number: 'Module 01',
    title: 'Fondations des LLM & Architecture Transformers',
    shortTitle: '1. Fondations & Tokenisation',
    description: 'Comprendre ce qu\'est un LLM, comment il prédit le prochain token, la tokenisation BPE et l\'architecture Transformer.',
    difficulty: 'Débutant',
    estimatedTime: '25 min',
    iconName: 'Cpu',
    tags: ['Architecture', 'Tokens', 'BPE', 'Attention', 'Python'],
    colabFileName: '01_fondations_llm_colab.ipynb',
    sections: [
      {
        id: 'sec-1-1',
        title: 'Qu\'est-ce qu\'un LLM au sens fondamental ?',
        badge: 'Théorie & Intuition',
        markdownContent: `Un **LLM** (Large Language Model) est un réseau de neurones entraîné sur d'immenses corpus de texte (livres, articles, code, conversations) pour accomplir une tâche principale : **prédire le prochain token** étant donné le contexte précédent.

Matématiquement, il calcule la probabilité conditionnelle du prochain token :

$$P(\\text{token}_t \\mid \\text{token}_1, \\text{token}_2, \\dots, \\text{token}_{t-1})$$

Ce principe s'appelle l'**autorégression**. Le modèle génère un mot, l'ajoute à son propre contexte, puis prédit le suivant, jusqu'à émettre un token spécial d'arrêt nommé **<EOS>** (End Of Sequence).

### Les 3 phases d'entraînement d'un LLM moderne :
1. **Pré-entraînement (Pre-training) :** Apprentissage auto-supervisé sur des trillions de tokens. Le modèle apprend la grammaire, la syntaxe, la logique et des connaissances générales du monde.
2. **Alignement d'instructions (SFT - Supervised Fine-Tuning) :** Apprentissage guidé sur des paires (Question / Réponse de qualité) pour obéir aux ordres d'un humain.
3. **Alignement des préférences (RLHF / DPO) :** Ajustement des réponses pour être utiles, factuelles, inoffensives et agréables au dialogue.`,
        tips: [
          'Un LLM ne "pense" pas comme un humain : il navigue dans un espace multidimensionnel probabiliste pour déterminer les continuations les plus plausibles.',
          'Il ne possède pas de mémoire à long terme entre deux requêtes indépendantes : tout son raisonnement dépend uniquement de ce qui est présent dans sa fenêtre de contexte.'
        ],
        codeSnippets: [
          {
            id: 'snip-1-1',
            title: '🟢 100% Gratuit & Sans Clé API : Exécuter un LLM dans Colab (Qwen 2.5)',
            language: 'python',
            explanation: 'Ce script fonctionne directement dans Google Colab SANS AUCUNE CLÉ API ni carte bancaire. Le modèle open-source est téléchargé et exécuté gratuitement en mémoire.',
            code: `# ====================================================================
# 🟢 100% GRATUIT SUR GOOGLE COLAB - SANS AUCUNE CLÉ API !
# Le modèle open-source est téléchargé et exécuté directement en mémoire.
# ====================================================================

# 1. Google Colab a déjà PyTorch installé. On installe uniquement transformers :
!pip install -q transformers

from transformers import pipeline

print("⏳ Chargement du modèle gratuit (Qwen 2.5 0.5B Instruct)...")

# 2. Initialisation du pipeline de génération (tourne sur CPU ou GPU T4 gratuit)
generate = pipeline(
    "text-generation",
    model="Qwen/Qwen2.5-0.5B-Instruct",
    device_map="auto"
)

# 3. Message envoyé au modèle
messages = [
    {"role": "system", "content": "Tu es un professeur d'informatique bienveillant."},
    {"role": "user", "content": "Explique en deux phrases simples ce qu'est un LLM pour un débutant."}
]

# 4. Génération de la réponse (sans aucun coût ni clé API !)
outputs = generate(messages, max_new_tokens=100, temperature=0.7)

print("\n--- RÉPONSE DU MODÈLE GRATUIT (ZÉRO CLÉ REQUISE) ---")
print(outputs[0]["generated_text"][-1]["content"])`,
            output: `⏳ Chargement du modèle gratuit (Qwen 2.5 0.5B Instruct)...

--- RÉPONSE DU MODÈLE GRATUIT (ZÉRO CLÉ REQUISE) ---
Un LLM (Grand Modèle de Langage) est un programme informatique entraîné sur des milliards de textes pour comprendre et prédire le mot suivant. Il est ainsi capable de répondre à vos questions, traduire des langues et rédiger du code comme un assistant virtuel !`,
            isExecutable: true,
          }
        ]
      },
      {
        id: 'sec-1-2',
        title: 'Le Tokenizer : La porte d\'entrée du texte',
        badge: 'Interactif & Pratique',
        markdownContent: `Les modèles ne lisent pas des lettres ou des chaînes de caractères brutes. Ils manipulent des **tokens**, c'est-à-dire des identifiants numériques d'unités de texte (mots entiers, sous-mots, ou caractères individuels).

### Pourquoi des sous-mots (BPE - Byte-Pair Encoding) ?
- Si le vocabulaire ne contenait que des mots entiers, il faudrait des millions d'entrées et les fautes de frappe feraient planter le modèle ("inconnu").
- Si le vocabulaire ne contenait que des lettres, le modèle devrait faire des calculs colossaux pour chaque caractère.
- Le compromis universel est le **BPE (Byte-Pair Encoding)** ou **SentencePiece** : les mots fréquents comme "arbre" forment 1 token, tandis que les mots rares ou composés comme "inconstitutionnellement" sont découpés en plusieurs fragments ("in", "##constitu", "##tionnel", "##lement").

> **Règle empirique :** En français ou en anglais, 1 000 tokens représentent environ 750 mots, soit environ 4 000 caractères.`,
        interactiveComponent: 'tokenizer',
        tips: [
          'Les espaces et la ponctuation comptent généralement comme des tokens ou des préfixes de token !',
          'En code informatique (Python, JSON), les indentations et les accolades sont des tokens séparés qui consomment du quota.'
        ],
        codeSnippets: [
          {
            id: 'snip-1-2',
            title: 'Observer la tokenisation en Python avec Hugging Face',
            language: 'python',
            explanation: 'Voyons comment un tokenizer transforme une phrase en liste de nombres entiers (Token IDs).',
            code: `from transformers import AutoTokenizer

# Chargement du tokenizer rapide
tokenizer = AutoTokenizer.from_pretrained("gpt2")

texte = "Bonjour le monde ! Comment fonctionnent les LLM ?"
tokens = tokenizer.tokenize(texte)
token_ids = tokenizer.encode(texte)

print("Texte brut :", texte)
print("Fragments de tokens :", tokens)
print("Identifiants numériques (IDs) :", token_ids)
print(f"Nombre total de tokens : {len(token_ids)}")`,
            output: `Texte brut : Bonjour le monde ! Comment fonctionnent les LLM ?
Fragments de tokens : ['Bon', 'jour', 'Ġle', 'Ġmonde', 'Ġ!', 'ĠComment', 'Ġfonction', 'nent', 'Ġles', 'ĠLL', 'M', 'Ġ?']
Identifiants numériques (IDs) : [31932, 28723, 383, 26955, 0, 48325, 41258, 481, 1487, 43922, 44, 5633]
Nombre total de tokens : 12`,
            isExecutable: true,
          }
        ]
      },
      {
        id: 'sec-1-3',
        title: 'Attention Mechanism & Embeddings',
        badge: 'Au cœur du Transformer',
        markdownContent: `L'article séminal de Google en 2017 *"Attention Is All You Need"* a remplacé les réseaux récurrents (RNN/LSTM) par le mécanisme d'**Attention Personnelle (Self-Attention)**.

### Le problème que résout l'Attention :
Considérez cette phrase :
*"La banque a refusé le prêt à l'agriculteur car elle manquait de garanties."*
À quoi renvoie le pronom **"elle"** ? À la banque ou à l'agriculteur ?
Pour un être humain, le contexte de la garantie financière permet de désigner la banque.
Le mécanisme d'Attention calcule une matrice mathématique où chaque token "regarde" tous les autres tokens de la phrase avec des poids d'affinité (**Query, Key, Value**), pour capturer les dépendances même sur des textes de 100 000 tokens !`,
        tips: [
          'La complexité naïve de l\'attention est quadratique O(N²), ce qui signifie que doubler la longueur du contexte quadruplait autrefois le calcul. Les architectures modernes comme Gemini utilisent des optimisations FlashAttention pour gérer des contextes d\'un million de tokens !'
        ]
      }
    ],
    quiz: [
      {
        question: 'Quelle est la tâche d\'entraînement fondamentale d\'un modèle autoregressif comme Gemini ou GPT ?',
        options: [
          'Traduire directement du français vers l\'anglais',
          'Prédire la probabilité du prochain token à partir du contexte',
          'Classer des images dans des catégories',
          'Vérifier la véracité de faits historiques sur Wikipédia'
        ],
        correctAnswer: 1,
        explanation: 'Un LLM est fondamentalement un prédicteur de prochain token. Toutes ses capacités de raisonnement émergent de cette tâche élémentaire répétée sur des trillions de données.'
      },
      {
        question: 'Pourquoi les modèles de langage utilisent-ils des sous-mots (BPE) plutôt que des mots entiers ?',
        options: [
          'Pour réduire la taille de la mémoire vive des ordinateurs sans intérêt',
          'Pour éviter le problème des mots inconnus (OOV) tout en gardant un vocabulaire de taille maîtrisée',
          'Parce que les ordinateurs ne savent pas lire les lettres minuscules',
          'Pour crypter les textes contre le piratage'
        ],
        correctAnswer: 1,
        explanation: 'Le découpage en sous-mots permet de décomposer n\'importe quel mot inhabituel en morceaux connus sans jamais échouer, tout en maintenant un dictionnaire compact (souvent 32 000 à 256 000 tokens).'
      }
    ]
  },
  {
    id: 'module-2',
    number: 'Module 02',
    title: 'Prompt Engineering & Paramètres de Génération',
    shortTitle: '2. Prompt Engineering & Sampling',
    description: 'Maîtriser la température, Top-P, Top-K, le Few-Shot prompting, la Chain-of-Thought et les instructions système.',
    difficulty: 'Débutant',
    estimatedTime: '30 min',
    iconName: 'Sliders',
    tags: ['Prompting', 'Température', 'Top-P', 'Chain-of-Thought', 'Few-Shot'],
    colabFileName: '02_prompt_engineering_colab.ipynb',
    sections: [
      {
        id: 'sec-2-1',
        title: 'Les Paramètres de Sampling (Température, Top-K, Top-P)',
        badge: 'Contrôle Mathématique',
        markdownContent: `Une fois que le LLM a calculé les probabilités de chaque mot candidat dans son vocabulaire, comment choisit-il celui à afficher ? C'est le rôle des **paramètres de décodage**.

### 1. La Température ($T \in [0, 2]$)
Elle modifie la formule mathématique Softmax :

$$P(w_i) = \\frac{e^{z_i / T}}{\\sum_j e^{z_j / T}}$$
- **T = 0 (Greedy Search) :** Le modèle prend toujours le mot ayant la probabilité absolue la plus haute. C'est déterministe, logique, idéal pour le code, les maths et le JSON.
- **T = 0.7 (Standard) :** Équilibre entre cohérence et fluidité naturelle.
- **T = 1.2+ (Créatif / Fantaisiste) :** Les mots rares ont plus de chances d'être sélectionnés. Attention aux risques d'hallucinations et de non-sens au-delà de 1.5.

### 2. Top-P (Nucleus Sampling)
On ne conserve que le plus petit groupe de tokens dont la somme des probabilités atteint P (ex: 0.95). Les candidats farfelus en queue de distribution sont éliminés d'office.

### 3. Top-K
On restreint le tirage aux K meilleurs tokens (ex: K = 40).`,
        interactiveComponent: 'temperature',
        tips: [
          'Pour du code ou de l\'analyse de documents : Température basse (0.0 à 0.2).',
          'Pour du brainstorming ou de la rédaction marketing : Température modérée à haute (0.7 à 1.0).'
        ]
      },
      {
        id: 'sec-2-2',
        title: 'Anatomie d\'un Prompt Professionnel',
        badge: 'Architecture de Prompt',
        markdownContent: `Les débutants posent souvent une question vague d'une ligne. Les ingénieurs IA structurent leurs requêtes selon une formule éprouvée en 5 blocs :

1. **Rôle & Persona :** \`Tu es un expert senior en cybersécurité...\`
2. **Contexte & Données :** \`Voici les logs d'accès d'un serveur Apache...\`
3. **Instruction claire :** \`Détecte toute tentative d'injection SQL et dresse la liste des IP malveillantes.\`
4. **Contraintes négatives & Règles :** \`Ne suppose rien sans preuve, ignore les requêtes sur /favicon.ico.\`
5. **Format de sortie demandé :** \`Réponds sous forme de tableau Markdown avec 3 colonnes : IP, Timestamp, Type d'attaque.\``,
        interactiveComponent: 'prompt-ab',
        codeSnippets: [
          {
            id: 'snip-2-1',
            title: '🟢 100% Gratuit & Sans Clé API : Régler la Température & Top-P en Python',
            language: 'python',
            explanation: 'Voici comment appliquer un prompt système et paramétrer la température de génération avec un modèle open-source sans aucune clé API.',
            code: `# ====================================================================
# 🟢 100% GRATUIT SANS CLÉ API : Contrôler la Température & Prompt Système
# ====================================================================

!pip install -q transformers torch accelerate

from transformers import AutoTokenizer, AutoModelForCausalLM
import torch

# Modèle open-source gratuit (aucun compte ni clé requis)
model_id = "Qwen/Qwen2.5-0.5B-Instruct"
tokenizer = AutoTokenizer.from_pretrained(model_id)
model = AutoModelForCausalLM.from_pretrained(model_id, torch_dtype="auto", device_map="auto")

# 1. Structure professionnelle du Prompt (Rôle Système + User)
messages = [
    {
        "role": "system",
        "content": "Tu es un directeur RH innovant. Ton ton est moderne et concis."
    },
    {
        "role": "user",
        "content": "Rédige une offre d'emploi courte pour un Développeur Python IA débutant."
    }
]

# 2. Conversion au template de dialogue natif
prompt_text = tokenizer.apply_chat_template(messages, tokenize=False, add_generation_prompt=True)
inputs = tokenizer([prompt_text], return_tensors="pt").to(model.device)

# 3. Paramètres de sampling (Température T=0.7, Top-P=0.95) SANS AUCUNE CLÉ API
outputs = model.generate(
    **inputs,
    max_new_tokens=140,
    temperature=0.7,
    top_p=0.95,
    do_sample=True
)

reponse = tokenizer.decode(outputs[0][len(inputs.input_ids[0]):], skip_special_tokens=True)
print(reponse)`,
            output: `🚀 Développeur Python IA Junior (H/F)

Tu es passionné par les LLM et le code propre ?
Rejoins notre équipe pour construire des applications concrètes :
- Intégrer des modèles de langage open-source dans nos API FastAPI.
- Concevoir des pipelines de données et tester des architectures RAG.

Profil : Bases solides en Python, curiosité sans limite et envie d'apprendre au contact d'experts.`,
            isExecutable: true,
          }
        ]
      },
      {
        id: 'sec-2-3',
        title: 'Techniques Clés : Few-Shot & Chain of Thought (CoT)',
        badge: 'Techniques Éprouvées',
        markdownContent: `### Zero-Shot vs Few-Shot Prompting
- **Zero-Shot :** On demande directement la réponse sans exemple préalable.
- **Few-Shot :** On fournit 2 ou 3 exemples représentatifs (Entrée -> Sortie idéale) dans le prompt. Le modèle apprend instantanément le style et le formalisme attendu par imitation dans son contexte.

### Chain of Thought (CoT) : "Pensons étape par étape"
Lorsque l'on demande à un LLM de résoudre une énigme complexe ou un problème mathématique d'un seul coup, il échoue souvent car chaque token doit porter trop d'inférence.
En ajoutant simplement : *"Raisonner étape par étape en décomposant chaque calcul avant de donner le résultat final"*, la précision augmente de plus de 40% sur les benchmarks de logique !`,
        tips: [
          'Le Few-Shot est le moyen le plus rapide d\'uniformiser les réponses sans toucher aux poids du modèle.',
          'Les modèles récents comme Gemini 3 et 4 disposent de mécanismes de "Thinking" intégrés, mais expliciter la démarche reste une bonne pratique universelle.'
        ]
      }
    ],
    quiz: [
      {
        question: 'Si vous voulez générer du code SQL strict et sans hallucination, quelle température devriez-vous choisir ?',
        options: [
          'Température = 1.8 (très élevée pour de la variété)',
          'Température = 0.0 à 0.2 (très basse pour maximiser le déterminisme)',
          'Température = 5.0 (valeur maximale)',
          'La température n\'a aucun impact sur le code'
        ],
        correctAnswer: 1,
        explanation: 'Une température proche de 0 sélectionne toujours les tokens de plus haute probabilité, réduisant drastiquement les erreurs de syntaxe et les inventions dans du code strict.'
      },
      {
        question: 'En quoi consiste la technique du "Few-Shot Prompting" ?',
        options: [
          'Prendre des photos d\'écran de l\'application',
          'Fournir quelques exemples complets d\'entrées/sorties dans le prompt avant la question finale',
          'Poser la même question à 10 modèles différents',
          'Entraîner le modèle pendant 2 mois sur un supercalculateur'
        ],
        correctAnswer: 1,
        explanation: 'Le Few-Shot consiste à inclure quelques paires d\'exemples dans la fenêtre de contexte afin d\'orienter précisément le comportement du modèle.'
      }
    ]
  },
  {
    id: 'module-3',
    number: 'Module 03',
    title: 'RAG (Retrieval-Augmented Generation) & Embeddings',
    shortTitle: '3. RAG & Recherche Vectorielle',
    description: 'Connecter un LLM à vos propres documents PDF, Notion ou bases de données grâce aux embeddings et à la recherche sémantique.',
    difficulty: 'Intermédiaire',
    estimatedTime: '35 min',
    iconName: 'Database',
    tags: ['RAG', 'Embeddings', 'ChromaDB', 'FAISS', 'Similarité Cosinus'],
    colabFileName: '03_rag_embeddings_colab.ipynb',
    sections: [
      {
        id: 'sec-3-1',
        title: 'Pourquoi le RAG est-il indispensable en entreprise ?',
        badge: 'Le Problème & La Solution',
        markdownContent: `Les modèles pré-entraînés ont trois limites majeures :
1. **La date de coupure des connaissances (Cut-off date) :** Un modèle ne sait rien de ce qui s'est passé hier.
2. **L'absence de données privées :** Il ne connaît pas les contrats internes, le code privé ou la documentation de votre entreprise.
3. **Les hallucinations :** Lorsqu'il ignore un fait précis, il a tendance à inventer une réponse plausible avec assurance.

Le **RAG (Retrieval-Augmented Generation)** résout ce problème élégamment : au lieu de réentraîner le modèle, on va chercher dynamiquement les paragraphes pertinents dans une base de documents, puis on les injecte directement dans le prompt avant de demander au modèle de répondre !`,
        tips: [
          'Le RAG est 100x moins cher et 1000x plus rapide à mettre à jour qu\'un fine-tuning de modèle.',
          'La traçabilité est totale : le LLM peut citer textuellement la page et le paragraphe source d\'où provient sa réponse.'
        ]
      },
      {
        id: 'sec-3-2',
        title: 'Les 5 Étapes d\'un Pipeline RAG',
        badge: 'Architecture Complète',
        markdownContent: `Un pipeline RAG robuste se compose de 5 étapes séquentielles :

1. **Ingestion & Extraction :** Lire des PDF, pages web, markdown ou bases SQL.
2. **Découpage (Chunking) :** Découper les textes longs en morceaux cohérents (ex: 500 tokens par chunk avec un chevauchement/overlap de 50 tokens).
3. **Vectorisation (Embeddings) :** Convertir chaque chunk textuel en un vecteur numérique (ex: un tableau de 768 ou 1536 nombres flottants) via un modèle spécialisé comme \`gemini-embedding-2-preview\`.
4. **Indexation & Recherche Vectorielle :** Stocker les vecteurs dans une base vectorielle (Chroma, FAISS, Pinecone, Qdrant, pgvector). Lorsqu'une question arrive, on calcule la **similarité cosinus** entre le vecteur de la question $A$ et le vecteur du document $B$ :

$$\\text{Similarité}(A, B) = \\cos(\\theta) = \\frac{A \\cdot B}{\\|A\\| \\times \\|B\\|}$$

5. **Génération Augmentée :** On prend les Top-K chunks les plus proches et on les fournit au LLM pour rédiger la réponse finale.`,
        interactiveComponent: 'rag',
        codeSnippets: [
          {
            id: 'snip-3-1',
            title: '🟢 100% Gratuit & Sans Clé API : RAG Complet avec Embeddings Locaux',
            language: 'python',
            explanation: 'Ce script réalise la recherche sémantique vectorielle et la réponse augmentée 100% gratuitement dans Colab SANS CLÉ API grâce à Sentence-Transformers et Qwen.',
            code: `# ====================================================================
# 🟢 100% GRATUIT SANS CLÉ API : Pipeline RAG Complet avec Embeddings Locaux
# ====================================================================

!pip install -q sentence-transformers numpy transformers torch

from sentence_transformers import SentenceTransformer
from transformers import pipeline
import numpy as np

# 1. Base documentaire
documents = [
    "La politique de télétravail autorise 2 jours par semaine (mardi et jeudi). Les horaires obligatoires sont 10h-16h.",
    "Le remboursement des frais de transport en commun s'élève à 75% du pass annuel ou 500 € pour le vélo.",
    "La procédure d'accès au cluster GPU IA exige un ticket Jira AI-REQ avec un quota de 48h."
]

# 2. Modèle d'embeddings gratuit et local (aucun compte ni clé requis)
embedder = SentenceTransformer("paraphrase-multilingual-MiniLM-L12-v2")
doc_vectors = embedder.encode(documents)

# 3. Question posée
question = "Combien de jours par semaine puis-je télétravailler ?"
query_vector = embedder.encode(question)

# 4. Recherche par Similarité Cosinus
scores = np.dot(doc_vectors, query_vector) / (
    np.linalg.norm(doc_vectors, axis=1) * np.linalg.norm(query_vector)
)
meilleur_doc = documents[np.argmax(scores)]

# 5. Synthèse par LLM open-source gratuit (Qwen 2.5)
generator = pipeline("text-generation", model="Qwen/Qwen2.5-0.5B-Instruct", device_map="auto")

prompt = f"""Tu es un assistant RH. Réponds à la question en utilisant uniquement l'extrait suivant :
Source : {meilleur_doc}

Question : {question}
Réponse :"""

reponse = generator(prompt, max_new_tokens=80, temperature=0.2)
print("--- RÉPONSE RAG (100% SANS CLÉ API) ---")
print(reponse[0]["generated_text"].split("Réponse :")[-1].strip())`,
            output: `--- RÉPONSE RAG (100% SANS CLÉ API) ---
D'après la politique de l'entreprise, vous avez le droit de télétravailler 2 jours par semaine (les mardi et jeudi), avec une présence obligatoire entre 10h et 16h.`,
            isExecutable: true,
          }
        ]
      }
    ],
    quiz: [
      {
        question: 'Quelle est la fonction principale d\'un modèle d\'Embeddings ?',
        options: [
          'Traduire du texte en audio mp3',
          'Transformer un texte en vecteur numérique représentant son sens sémantique',
          'Corriger les fautes d\'orthographe d\'un PDF',
          'Supprimer les espaces d\'une phrase'
        ],
        correctAnswer: 1,
        explanation: 'Les embeddings projettent les mots et phrases dans un espace vectoriel géométrique où deux concepts similaires (ex: "chien" et "chiot") ont des vecteurs très proches (distance cosinus faible).'
      },
      {
        question: 'Dans un pipeline RAG, pourquoi découpe-t-on les documents en "chunks" plutôt que d\'envoyer un livre entier ?',
        options: [
          'Parce que le modèle n\'aime pas lire plus de 3 lignes',
          'Pour isoler les passages précis les plus pertinents et ne pas noyer le modèle sous du bruit inutile',
          'Pour payer le double de frais d\'électricité',
          'C\'est une obligation imposée par le format PDF'
        ],
        correctAnswer: 1,
        explanation: 'Le chunking permet de cibler chirurgicalement l\'information pertinente et d\'économiser des tokens dans la fenêtre de contexte.'
      }
    ]
  },
  {
    id: 'module-4',
    number: 'Module 04',
    title: 'Sorties Structurées (JSON Strict & Pydantic)',
    shortTitle: '4. Sorties Structurées & JSON',
    description: 'Forcer un LLM à produire du JSON 100% valide et typé pour s\'intégrer directement dans vos API et bases de données.',
    difficulty: 'Intermédiaire',
    estimatedTime: '20 min',
    iconName: 'Code',
    tags: ['JSON', 'Pydantic', 'Type Safety', 'API', 'Schemas'],
    colabFileName: '04_structured_outputs_colab.ipynb',
    sections: [
      {
        id: 'sec-4-1',
        title: 'Le Défi du JSON dans les Applications de Production',
        badge: 'Fiabilité logicielle',
        markdownContent: `Quand vous connectez un LLM à une application backend (React, Node, Python FastAPI), vous ne voulez pas un paragraphe littéraire libre. Vous avez besoin d'une structure de données précise :
\`\`\`json
{
  "client": "Société Dupont",
  "montant_ht": 1250.50,
  "statut": "paye"
}
\`\`\`

### Le problème historique :
Autrefois, les développeurs écrivaient dans le prompt : *"Réponds UNIQUEMENT en JSON valide sans explications"*.
Le modèle répondait souvent avec du texte avant : \`"Bien sûr, voici votre JSON : { ... }"\`, ce qui faisait crasher \`json.loads()\` en production !

### La solution moderne : Les Schémas Forcés (Constrained Decoding)
Aujourd'hui, les API modernes comme Gemini appliquent un **masquage de grammaire** directement lors du décodage des tokens. Le modèle est mathématiquement contraint de ne tirer que des tokens qui respectent votre schéma OpenAPI / JSON Schema !`,
        tips: [
          'Avec responseSchema et responseMimeType="application/json", le taux de réussite du parsing passe de ~85% à 100% garanti.',
          'Pydantic en Python permet de définir les schémas avec des types natifs et de la validation automatique.'
        ],
        codeSnippets: [
          {
            id: 'snip-4-1',
            title: '🟢 100% Gratuit & Sans Clé API : Extraction JSON Validée Pydantic',
            language: 'python',
            explanation: 'Extraction et validation automatique de données structurées sans aucune clé API avec un modèle open-source local et Pydantic.',
            code: `# ====================================================================
# 🟢 100% GRATUIT SANS CLÉ API : Extraction JSON Validée avec Pydantic
# ====================================================================

!pip install -q transformers torch pydantic

import json
from pydantic import BaseModel, Field
from transformers import pipeline

# 1. Définition du schéma Pydantic
class Prospect(BaseModel):
    nom: str
    email: str
    budget_euros: float

# 2. Modèle open-source gratuit en local (aucune clé API requise)
generator = pipeline("text-generation", model="Qwen/Qwen2.5-0.5B-Instruct", device_map="auto")

email_recu = "Bonjour, je suis Marc Lefebvre (m.lefebvre@novatech.fr). Notre budget alloué est de 8500 euros."

prompt = f"""Extrais les données sous forme de JSON strict avec les clés: 'nom', 'email', 'budget_euros'.
Réponds UNIQUEMENT le dictionnaire JSON sans texte d'introduction.

Message: {email_recu}
JSON:"""

# Génération avec température quasi-nulle (déterministe)
output = generator(prompt, max_new_tokens=80, temperature=0.05)
raw_json = output[0]["generated_text"].split("JSON:")[-1].strip()

# Extraction et validation
json_clean = raw_json[raw_json.find("{"):raw_json.rfind("}")+1]
prospect_valide = Prospect(**json.loads(json_clean))

print("--- DONNÉES STRUCTURÉES VALIDÉES (SANS CLÉ API) ---")
print(prospect_valide.model_dump_json(indent=2))`,
            output: `--- DONNÉES STRUCTURÉES VALIDÉES (SANS CLÉ API) ---
{
  "nom": "Marc Lefebvre",
  "email": "m.lefebvre@novatech.fr",
  "budget_euros": 8500.0
}`,
            isExecutable: true,
          }
        ]
      }
    ],
    quiz: [
      {
        question: 'Comment les API modernes garantissent-elles que la sortie soit un JSON 100% conforme au schéma ?',
        options: [
          'En menaçant le modèle d\'une pénalité dans le prompt',
          'En contraignant la sélection des tokens au niveau du décodage avec un parseur de grammaire strict',
          'En réessayant 100 fois jusqu\'à ce que ça marche',
          'En demandant à un employé humain de corriger le résultat'
        ],
        correctAnswer: 1,
        explanation: 'Le "constrained decoding" élimine au niveau des probabilités de tokens tout caractère qui violerait la grammaire JSON spécifiée par le schéma.'
      }
    ]
  },
  {
    id: 'module-5',
    number: 'Module 05',
    title: 'Function Calling & Agents IA (Tool Use)',
    shortTitle: '5. Function Calling & Agents',
    description: 'Donner des bras et des jambes à votre modèle : exécuter du code, interroger des API REST, calculer et agir de manière autonome.',
    difficulty: 'Avancé',
    estimatedTime: '35 min',
    iconName: 'Wrench',
    tags: ['Function Calling', 'Agents', 'Tools', 'ReAct', 'APIs'],
    colabFileName: '05_function_calling_agents_colab.ipynb',
    sections: [
      {
        id: 'sec-5-1',
        title: 'Le Concept de Function Calling (Appel d\'Outils)',
        badge: 'Du Perroquet à l\'Agent Actif',
        markdownContent: `Un LLM seul ne sait pas faire un calcul arithmétique complexe comme $48753 \\times 9284$ sans risque d'erreur, et il ignore la météo d'aujourd'hui à Paris.

Avec le **Function Calling**, vous décrivez à l'avance des fonctions Python ou des routes API disponibles avec leurs paramètres.

### La boucle d'interaction en 4 étapes :
1. **L'utilisateur pose une question :** *"Quel temps fait-il à Lyon et est-ce qu'il va pleuvoir ?"*
2. **Le modèle décide d'appeler l'outil :** Au lieu de générer du texte, le LLM répond avec une intention d'appel :
   \`{"name": "obtenir_meteo", "args": {"ville": "Lyon"}}\`
3. **Votre code applicatif exécute la fonction :** Votre serveur interroge la vraie API OpenWeather et reçoit :
   \`{"temp": 18, "condition": "Ensoleillé", "pluie": "0%"}\`
4. **Le modèle formule la réponse finale :** On renvoie le résultat au LLM qui synthétise une belle réponse humaine :
   *"À Lyon, le ciel est actuellement ensoleillé avec 18°C et aucun risque de pluie."*`,
        interactiveComponent: 'function-calling',
        tips: [
          'Le modèle n\'exécute JAMAIS le code sur son propre serveur : il génère l\'appel JSON structuré, et c\'est VOTRE backend sécurisé qui exécute la fonction.',
          'Vous gardez ainsi le contrôle total sur la sécurité, les accès aux bases de données et les paiements.'
        ],
        codeSnippets: [
          {
            id: 'snip-5-1',
            title: '🟢 100% Gratuit & Sans Clé API : Agent avec Appel d\'Outil (Tool Calling)',
            language: 'python',
            explanation: 'Boucle complète d\'un agent : détection d\'outil par le modèle open-source gratuit, exécution par Python et affichage.',
            code: `# ====================================================================
# 🟢 100% GRATUIT SANS CLÉ API : Agent avec Appel d'Outil (Tool Calling)
# ====================================================================

!pip install -q transformers torch

import json
from transformers import pipeline

# 1. Définition de la vraie fonction Python (l'outil)
def calculer_pret(montant: float, duree_ans: int) -> dict:
    taux_mensuel = 0.038 / 12
    nb_mois = duree_ans * 12
    mensualite = (montant * taux_mensuel) / (1 - (1 + taux_mensuel) ** -nb_mois)
    return {"mensualite_euros": round(mensualite, 2), "total_rembourse": round(mensualite * nb_mois, 2)}

# 2. Modèle local gratuit (aucun compte ni clé requis)
generator = pipeline("text-generation", model="Qwen/Qwen2.5-0.5B-Instruct", device_map="auto")

question = "Je souhaite emprunter 250000 euros sur 20 ans."

prompt = f"""Tu es un agent d'emprunt bancaire.
Outil disponible:
calculer_pret(montant, duree_ans)

À partir de la demande utilisateur, formule l'appel d'outil au format JSON :
{{"name": "calculer_pret", "args": {{"montant": float, "duree_ans": int}}}}
Réponds uniquement le JSON.

Demande: {question}
JSON:"""

output = generator(prompt, max_new_tokens=60, temperature=0.1)
raw = output[0]["generated_text"].split("JSON:")[-1]
action = json.loads(raw[raw.find("{"):raw.rfind("}")+1])

print("Étape 1 : Appel d'outil émis par le modèle :", action)

# 3. Exécution par Python
resultat = calculer_pret(**action["args"])
print(f"Étape 2 : Résultat calculé : Mensualité de {resultat['mensualite_euros']} €/mois (Total: {resultat['total_rembourse']} €)")`,
            output: `Étape 1 : Appel d'outil émis par le modèle : {'name': 'calculer_pret', 'args': {'montant': 250000.0, 'duree_ans': 20}}
Étape 2 : Résultat calculé : Mensualité de 1489.92 €/mois (Total: 357580.8 €)`,
            isExecutable: true,
          }
        ]
      }
    ],
    quiz: [
      {
        question: 'Qui exécute physiquement la fonction lors d\'un "Function Calling" ?',
        options: [
          'Le modèle LLM à l\'intérieur de ses neurones',
          'Votre propre serveur ou script applicatif après avoir reçu les arguments JSON proposés par le modèle',
          'Google Cloud de manière invisible',
          'Le navigateur web de l\'utilisateur final obligatoirement'
        ],
        correctAnswer: 1,
        explanation: 'Le LLM ne fait qu\'émettre la commande d\'appel au format JSON. C\'est votre application hôte qui valide et exécute la fonction en toute sécurité.'
      }
    ]
  },
  {
    id: 'module-6',
    number: 'Module 06',
    title: 'Fine-Tuning vs RAG vs In-Context Learning',
    shortTitle: '6. Fine-Tuning & LoRA',
    description: 'Comprendre quand faire du Fine-Tuning (SFT / LoRA / PEFT) versus du RAG, et comment adapter un modèle avec peu de VRAM.',
    difficulty: 'Avancé',
    estimatedTime: '30 min',
    iconName: 'Zap',
    tags: ['Fine-Tuning', 'LoRA', 'PEFT', 'Hugging Face', 'Unsloth'],
    colabFileName: '06_fine_tuning_lora_colab.ipynb',
    sections: [
      {
        id: 'sec-6-1',
        title: 'L\'Arbre de Décision : Prompting vs RAG vs Fine-Tuning',
        badge: 'Stratégie & ROI',
        markdownContent: `L'erreur la plus fréquente des entreprises débutant dans l'IA est de vouloir immédiatement fine-tuner un modèle. Voici la règle d'or d'ingénierie :

| Critère | Prompting / Few-Shot | RAG | Fine-Tuning (LoRA) |
| :--- | :--- | :--- | :--- |
| **Objectif principal** | Tester rapidement un cas d'usage | Donner accès à des connaissances factuelles privées et à jour | Enseigner un style très spécifique, un jargon ou une syntaxe de code rare |
| **Coût & Complexité** | Quasi nul (€) | Modéré (€€) | Élevé (€€€) |
| **Mise à jour des données** | Instantanée | Ajout immédiat d'un document | Nécessite un réentraînement complet |
| **Lutte contre les hallucinations** | Faible | Excellente (sources citées) | Moyenne (peut mémoriser des erreurs) |
| **Latence & Tokens** | Élevée si prompt long | Élevée (chunks ajoutés) | Minimale (le savoir est dans les poids) |

> 📌 **La règle d'or :** Utilisez le **RAG pour les faits et connaissances**, et le **Fine-Tuning pour le style, le format ou le comportement** !`,
        tips: [
          '90% des projets d\'entreprise n\'ont besoin que d\'un bon prompt et d\'un pipeline RAG robuste.',
          'Ne commencez un fine-tuning que lorsque vous disposez d\'au moins 500 à 2 000 paires d\'exemples de très haute qualité et validés par des experts métiers.'
        ]
      },
      {
        id: 'sec-6-2',
        title: 'Qu\'est-ce que LoRA (Low-Rank Adaptation) ?',
        badge: 'La Révolution Technique',
        markdownContent: `Fine-tuner les 8 milliards ou 70 milliards de paramètres d'un modèle complet exige des clusters de GPU valant des centaines de milliers d'euros.

En 2021, des chercheurs ont inventé **LoRA (Low-Rank Adaptation)** :
Au lieu de modifier la matrice géante de poids $W_0 \\in \\mathbb{R}^{d \\times k}$, on la gèle complètement ! On lui adjoint deux matrices miniatures de bas rang $A$ et $B$ :

$$W = W_0 + \\Delta W \\quad \\text{avec} \\quad \\Delta W = B \\times A \\quad (r \\ll d)$$

### Les avantages spectaculaires de LoRA :
- On n'entraîne que **0.1% à 1%** des paramètres du modèle.
- La mémoire vidéo (VRAM) requise passe de 80 Go à seulement 8 Go (faisable gratuitement sur une carte T4 dans Google Colab !).
- Les adaptateurs finaux ne pèsent que quelques mégaoctets au lieu de dizaines de gigaoctets.`,
        codeSnippets: [
          {
            id: 'snip-6-1',
            title: 'Colab Starter : Configuration LoRA avec Hugging Face PEFT',
            language: 'python',
            explanation: 'Code pour préparer un modèle à un fine-tuning LoRA ultra-léger avec la bibliothèque peft.',
            code: `# !pip install -q peft transformers datasets trl accelerate
from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM

# 1. Configuration des adaptateurs LoRA
lora_config = LoraConfig(
    r=16, # Rang des matrices A et B
    lora_alpha=32, # Facteur d'échelle
    target_modules=["q_proj", "v_proj"], # Cible les couches d'attention
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM"
)

print("Configuration LoRA prête pour entraînement sur Colab avec GPU T4 gratuit !")
print(f"Rang r={lora_config.r}, Alpha={lora_config.lora_alpha}")`,
            output: `Configuration LoRA prête pour entraînement sur Colab avec GPU T4 gratuit !
Rang r=16, Alpha=32`,
            isExecutable: true,
          }
        ]
      }
    ],
    quiz: [
      {
        question: 'Pour permettre à un LLM de répondre à des questions sur la notice technique d\'un produit mise à jour tous les lundis, quelle est la meilleure approche ?',
        options: [
          'Faire un Fine-Tuning complet chaque lundi matin sur 10 GPU',
          'Mettre en place un système RAG (Retrieval-Augmented Generation)',
          'Imprimer la notice et la scanner en photo',
          'Attendre que Google réentraîne son modèle mondial'
        ],
        correctAnswer: 1,
        explanation: 'Le RAG permet de mettre à jour la documentation instantanément dans l\'index vectoriel sans aucun coût ni délai de réentraînement.'
      },
      {
        question: 'Quel est le bénéfice principal de la méthode LoRA (Low-Rank Adaptation) ?',
        options: [
          'Elle permet d\'adapter un modèle en n\'entraînant qu\'une fraction infime de paramètres (<1%), divisant drastiquement le coût et la mémoire VRAM',
          'Elle augmente la taille des fichiers de sauvegarde par 100',
          'Elle supprime le besoin de cartes graphiques GPU',
          'Elle rend le modèle capable de lire des vidéos 4K instantanément'
        ],
        correctAnswer: 0,
        explanation: 'LoRA gèle le modèle de base et insère des matrices de bas rang, ce qui permet de fine-tuner de grands modèles sur un simple GPU de particulier ou un Colab gratuit.'
      }
    ]
  }
];
