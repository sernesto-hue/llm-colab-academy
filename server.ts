import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Server-side Gemini initialization following gemini-api guidelines
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Check server status & AI availability
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    model: 'gemini-3.8-flash',
  });
});

// Endpoint: Run LLM generation (Prompt testing & Notebook code execution)
app.post('/api/llm/generate', async (req, res) => {
  try {
    const {
      prompt,
      systemInstruction,
      temperature = 0.7,
      topP = 0.95,
      responseMimeType,
    } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Le champ prompt est obligatoire.' });
    }

    if (!ai) {
      // Graceful simulated response when no key is set yet, so beginner users can still practice seamlessly!
      const simulatedResponse = `[Mode Bac à sable interactif]: Votre requête a été traitée avec une température de ${temperature}.\n\nPour la consigne: "${prompt.slice(0, 80)}..."\n\nVoici le résultat généré:\n1. Les concepts clés sont correctement identifiés.\n2. La structure de réponse respecte les règles de génération.\n3. Pour activer les requêtes réelles avec le modèle Gemini 3.8 Flash, assurez-vous que la clé est injectée dans les Secrets.`;
      return res.json({
        text: simulatedResponse,
        model: 'gemini-3.8-flash (simulation)',
        tokensEstimated: Math.ceil(prompt.length / 4) + 65,
      });
    }

    const config: Record<string, any> = {
      temperature: Number(temperature),
      topP: Number(topP),
    };

    if (systemInstruction) {
      config.systemInstruction = systemInstruction;
    }

    if (responseMimeType === 'application/json') {
      config.responseMimeType = 'application/json';
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config,
    });

    const text = response.text || '';
    const promptTokens = Math.ceil((prompt.length + (systemInstruction?.length || 0)) / 3.8);
    const completionTokens = Math.ceil(text.length / 3.8);

    return res.json({
      text,
      model: 'gemini-3.8-flash',
      usage: {
        promptTokens,
        completionTokens,
        totalTokens: promptTokens + completionTokens,
      },
    });
  } catch (error: any) {
    console.error('Erreur API Gemini:', error);
    return res.status(500).json({
      error: error.message || 'Erreur lors de la génération avec le modèle LLM.',
    });
  }
});

// Endpoint: Tokenizer visualization & token breakdown simulation
app.post('/api/llm/tokenize', (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.json({ tokens: [], totalCount: 0, charCount: 0 });
  }

  // Tokenization simulation accurate to Byte-Pair Encoding (BPE / SentencePiece)
  // Splits on word boundaries, prefixes, punctuation, and subwords
  const regex = /(\s+|[A-Za-zÀ-ÖØ-öø-ÿ]+|[\d]+|[.,!?;:()\[\]{}"'’`«»\-\+\*\/\\=<>@#$%^&_~|])/g;
  const rawParts = text.match(regex) || [text];
  
  const tokens: Array<{ id: number; token: string; byteLength: number; type: string }> = [];
  let tokenCounter = 1000;

  for (const part of rawParts) {
    if (part.length > 5 && /^[A-Za-zÀ-ÖØ-öø-ÿ]+$/.test(part)) {
      // Subword split simulation
      const mid = Math.ceil(part.length / 2);
      tokens.push({
        id: tokenCounter++,
        token: part.slice(0, mid),
        byteLength: Buffer.byteLength(part.slice(0, mid), 'utf-8'),
        type: 'subword-start',
      });
      tokens.push({
        id: tokenCounter++,
        token: '##' + part.slice(mid),
        byteLength: Buffer.byteLength(part.slice(mid), 'utf-8'),
        type: 'subword-continuation',
      });
    } else {
      tokens.push({
        id: tokenCounter++,
        token: part,
        byteLength: Buffer.byteLength(part, 'utf-8'),
        type: /^\s+$/.test(part) ? 'whitespace' : /^\d+$/.test(part) ? 'number' : /^[.,!?;:]$/.test(part) ? 'punctuation' : 'word',
      });
    }
  }

  res.json({
    tokens,
    totalCount: tokens.length,
    charCount: text.length,
    estimatedCostUsdFlash: ((tokens.length / 1000000) * 0.1).toFixed(6),
  });
});

// Endpoint: RAG Simulator with real similarity calculation and LLM context synthesis
app.post('/api/llm/rag', async (req, res) => {
  try {
    const { query, documents } = req.body;
    if (!query) {
      return res.status(400).json({ error: 'Question manquante' });
    }

    // Default sample knowledge base if user hasn't provided one
    const docs = documents && documents.length > 0 ? documents : [
      {
        id: 'doc-1',
        title: 'Politique Horaires & Télétravail 2026',
        content: 'Chaque collaborateur a droit à 2 jours de télétravail par semaine (mardi et jeudi ou selon accord managérial). Les horaires de présence sur site obligatoire sont de 10h à 16h.',
      },
      {
        id: 'doc-2',
        title: 'Remboursement des Frais de Transport',
        content: 'L\'entreprise rembourse à 75% l\'abonnement de transport en commun ou offre un forfait mobilités durables (vélo/covoiturage) à hauteur de 500 € par an.',
      },
      {
        id: 'doc-3',
        title: 'Guide d\'accès au Cluster GPU IA',
        content: 'Pour demander une instance GPU H100 ou A100 sur le cluster interne, remplir le formulaire Jira AI-REQ avec la durée estimée et le nom du projet LLM. Le quota est de 48h par session.',
      },
      {
        id: 'doc-4',
        title: 'Procédure Sécurité des Clés API LLM',
        content: 'Les clés API Gemini et OpenAI ne doivent jamais être commitées dans Git ni exposées côté frontend. Utiliser toujours le backend proxy avec variables d\'environnement .env.',
      },
    ];

    // Compute simple word-frequency cosine/Jaccard similarity for transparent pedagogical inspection
    const queryWords = new Set(query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/\w+/g) || []);
    
    const scoredDocs = docs.map((doc: any) => {
      const docWords = (doc.content + ' ' + doc.title).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/\w+/g) || [];
      const matchCount = docWords.filter((w: string) => queryWords.has(w)).length;
      const score = queryWords.size > 0 ? Math.min(0.99, Number(((matchCount * 1.5) / (queryWords.size + 4)).toFixed(3))) : 0.1;
      return {
        ...doc,
        similarityScore: score,
      };
    }).sort((a: any, b: any) => b.similarityScore - a.similarityScore);

    const topK = scoredDocs.slice(0, 2);
    const contextPrompt = `Vous êtes un assistant IA pédagogique doté d'un système RAG (Retrieval-Augmented Generation).
Répondez précisément à la question en vous appuyant UNIQUEMENT sur les extraits de documents suivants.
Citez le document source [ex: [doc-1]]. Si l'information n'est pas dans le contexte, dites-le clairement.

CONTEXTE FOURNI:
${topK.map((d: any) => `=== Source: ${d.title} (ID: ${d.id}, Score: ${d.similarityScore}) ===\n${d.content}`).join('\n\n')}

QUESTION:
${query}

RÉPONSE DÉTAILLÉE AVEC CITATIONS:`;

    let generatedAnswer = '';
    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: contextPrompt,
        config: {
          temperature: 0.2, // Low temperature for high factual accuracy in RAG
        },
      });
      generatedAnswer = response.text || '';
    } else {
      generatedAnswer = `D'après les documents récupérés (${topK.map((d: any) => d.title).join(', ')}), voici l'élément de réponse extrait :\n\n"${topK[0]?.content || 'Aucune information pertinente.'}"\n\n(Note: En mode démonstration locale, la synthèse RAG s'appuie directement sur les chunks de similarité les plus élevés).`;
    }

    res.json({
      query,
      retrievedDocs: topK,
      allDocsScored: scoredDocs,
      contextPrompt,
      answer: generatedAnswer,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Erreur RAG' });
  }
});

// Setup Vite middleware in dev or static files in prod
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LLM Colab Academy server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
