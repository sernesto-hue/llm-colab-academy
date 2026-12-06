import React, { useState, useEffect } from 'react';
import { CURRICULUM_MODULES } from './data/curriculumData';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { NotebookView } from './components/NotebookView';
import { OverviewRoadmap } from './components/OverviewRoadmap';
import { CodeGenerator } from './components/CodeGenerator';

export default function App() {
  const [activeTab, setActiveTab] = useState<'curriculum' | 'generator' | 'overview'>('overview');
  const [activeModuleId, setActiveModuleId] = useState<string>('module-1');
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('llm_colab_completed_modules');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('llm_colab_completed_modules', JSON.stringify(completedModuleIds));
    } catch (e) {
      console.error(e);
    }
  }, [completedModuleIds]);

  const activeModuleIndex = CURRICULUM_MODULES.findIndex((m) => m.id === activeModuleId);
  const currentModule = CURRICULUM_MODULES[activeModuleIndex] || CURRICULUM_MODULES[0];

  const handleToggleComplete = (moduleId: string) => {
    setCompletedModuleIds((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const handleNextModule = () => {
    if (activeModuleIndex < CURRICULUM_MODULES.length - 1) {
      setActiveModuleId(CURRICULUM_MODULES[activeModuleIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevModule = () => {
    if (activeModuleIndex > 0) {
      setActiveModuleId(CURRICULUM_MODULES[activeModuleIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStartModule = (moduleId: string) => {
    setActiveModuleId(moduleId);
    setActiveTab('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 font-sans selection:bg-indigo-600 selection:text-white">
      {/* Sidebar */}
      <Sidebar
        modules={CURRICULUM_MODULES}
        activeModuleId={activeModuleId}
        onSelectModule={(id) => {
          setActiveModuleId(id);
          setActiveTab('curriculum');
        }}
        completedModuleIds={completedModuleIds}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <Navbar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          currentModuleName={currentModule?.number}
        />

        <main className="flex-1 overflow-y-auto">
          {activeTab === 'overview' && (
            <OverviewRoadmap
              onStartModule={handleStartModule}
              completedIds={completedModuleIds}
            />
          )}

          {activeTab === 'curriculum' && (
            <NotebookView
              module={currentModule}
              isCompleted={completedModuleIds.includes(currentModule.id)}
              onToggleComplete={handleToggleComplete}
              onNextModule={handleNextModule}
              onPrevModule={handlePrevModule}
              hasNext={activeModuleIndex < CURRICULUM_MODULES.length - 1}
              hasPrev={activeModuleIndex > 0}
            />
          )}

          {activeTab === 'generator' && (
            <div className="px-4 py-8 md:px-8 max-w-5xl mx-auto w-full">
              <CodeGenerator />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
