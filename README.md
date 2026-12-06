# LLM Colab Academy — Guide pratique débutant

Dossier interactif pour apprendre les modèles de langage (LLM, large language models) pas à pas : architecture, ingénierie de prompt, génération augmentée par récupération (RAG, retrieval-augmented generation), agents, et exemples exécutables exportables vers Google Colab. L'application fonctionne en mode bac à sable sans clé ; une clé Gemini active les générations réelles via le serveur.

*English: Interactive beginner guide to large language models, covering architecture, prompt engineering, RAG and agents, with Colab-exportable examples.*

## Lancer l'application en local

Prérequis : Node.js.

1. Installer les dépendances : `npm install`
2. Copier `.env.example` vers `.env.local`, puis renseigner `GEMINI_API_KEY` (clé API Gemini, sans la commettre dans Git). Cette clé est optionnelle : sans elle, l'application reste utilisable en simulation.
3. Lancer l'application : `npm run dev` (commande définie dans `package.json` : elle démarre le serveur `server.ts` sur le port 3000)

Construit avec Google AI Studio.

⚠️ Outil pédagogique et d'aide à la révision, pas un dispositif médical ; ne remplace pas le jugement clinique.

Auteur : Dr Ernesto Sanchez-Diez, médecin du travail.
