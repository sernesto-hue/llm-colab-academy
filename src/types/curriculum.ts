export interface CodeSnippet {
  id: string;
  title: string;
  language: 'python' | 'json' | 'bash';
  code: string;
  explanation: string;
  output?: string;
  isExecutable?: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface NotebookSection {
  id: string;
  title: string;
  badge?: string;
  markdownContent: string;
  codeSnippets?: CodeSnippet[];
  interactiveComponent?: 'tokenizer' | 'temperature' | 'rag' | 'prompt-ab' | 'function-calling';
  tips?: string[];
  commonPitfalls?: string[];
}

export interface ModuleDossier {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  difficulty: 'Débutant' | 'Intermédiaire' | 'Avancé';
  estimatedTime: string;
  iconName: string;
  tags: string[];
  sections: NotebookSection[];
  quiz: QuizQuestion[];
  colabFileName: string;
}
