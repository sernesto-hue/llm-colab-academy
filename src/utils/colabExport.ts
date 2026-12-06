import { ModuleDossier } from '../types/curriculum';

export function generateJupyterNotebook(module: ModuleDossier): string {
  const cells: any[] = [];

  // Header Markdown cell
  cells.push({
    cell_type: 'markdown',
    metadata: {},
    source: [
      `# 🚀 ${module.number} - ${module.title}\n`,
      `**Niveau:** ${module.difficulty} | **Durée estimée:** ${module.estimatedTime}\n`,
      `**Mode d'exécution:** 🟢 100% Gratuit & Sans Clé API requise (Modèles Open-Source)\n`,
      `**Description:** ${module.description}\n\n`,
      `> 💡 **Zéro Clé API Requise :** Ce notebook est conçu pour être exécuté immédiatement et gratuitement dans Google Colab avec Hugging Face Transformers et des modèles ouverts légers (Qwen 2.5 / SmolLM / MiniLM) !\n\n`,
      `---`
    ]
  });

  // Installation environment cell
  cells.push({
    cell_type: 'markdown',
    metadata: {},
    source: [
      `## 📦 Étape 0: Installation des bibliothèques 100% Gratuites dans Colab\n`,
      `Exécutez cette cellule pour installer les packages open-source (` + (module.tags.join(', ')) + `). Aucune carte bancaire ni clé API n'est demandée.\n`
    ]
  });

  cells.push({
    cell_type: 'code',
    execution_count: null,
    metadata: {},
    outputs: [],
    source: [
      `# 💡 Google Colab intègre déjà PyTorch par défaut.\n`,
      `# On installe UNIQUEMENT transformers pour éviter tout conflit de version !\n`,
      `!pip install -q transformers\n`,
      `print("✅ Environnement 100% Gratuit prêt ! Aucune clé API nécessaire.")\n`
    ]
  });

  // Iterate over sections
  for (const section of module.sections) {
    cells.push({
      cell_type: 'markdown',
      metadata: {},
      source: [
        `## 📌 ${section.title}\n\n`,
        `${section.markdownContent}\n`
      ]
    });

    if (section.tips && section.tips.length > 0) {
      cells.push({
        cell_type: 'markdown',
        metadata: {},
        source: [
          `> 💡 **Conseil pratique:**\n`,
          ...section.tips.map(t => `> - ${t}\n`)
        ]
      });
    }

    if (section.codeSnippets) {
      for (const snippet of section.codeSnippets) {
        cells.push({
          cell_type: 'markdown',
          metadata: {},
          source: [
            `### 💻 Exemple : ${snippet.title}\n`,
            `${snippet.explanation}\n`
          ]
        });

        cells.push({
          cell_type: 'code',
          execution_count: null,
          metadata: {},
          outputs: [],
          source: snippet.code.split('\n').map((line, idx, arr) => idx < arr.length - 1 ? line + '\n' : line)
        });
      }
    }
  }

  // Quiz summary cell
  if (module.quiz && module.quiz.length > 0) {
    cells.push({
      cell_type: 'markdown',
      metadata: {},
      source: [
        `## 🎯 Auto-Évaluation / Quiz Rapide\n\n`,
        ...module.quiz.map((q, idx) => 
          `**Question ${idx + 1}:** ${q.question}\n` +
          q.options.map((opt, oIdx) => `- ${oIdx === q.correctAnswer ? '[x]' : '[ ]'} ${opt}`).join('\n') +
          `\n*Explication:* ${q.explanation}\n\n`
        )
      ]
    });
  }

  const notebookObj = {
    nbformat: 4,
    nbformat_minor: 0,
    metadata: {
      colab: {
        provenance: [],
        name: module.colabFileName,
        toc_visible: true,
      },
      kernelspec: {
        name: 'python3',
        display_name: 'Python 3',
      },
      language_info: {
        name: 'python',
      },
    },
    cells,
  };

  return JSON.stringify(notebookObj, null, 2);
}

export function downloadNotebookFile(module: ModuleDossier) {
  const jsonContent = generateJupyterNotebook(module);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = module.colabFileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
