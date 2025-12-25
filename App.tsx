
import React, { useState, useCallback } from 'react';
import { Subject, TestData } from './types';
import { PTB_SYLLABUS, SCHOOL_NAME } from './constants';
import { generateTestContent } from './services/geminiService';
import TestSheet from './components/TestSheet';

// Simple Icons
const DownloadIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
);
const PrintIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
);
const LoaderIcon = () => (
  <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
);

const App: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<Subject>(Subject.MATHEMATICS);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedTest, setGeneratedTest] = useState<TestData | null>(null);

  const handleSubjectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedSubject(e.target.value as Subject);
    setSelectedChapters([]);
  };

  const toggleChapter = (chapter: string) => {
    setSelectedChapters(prev => 
      prev.includes(chapter) 
        ? prev.filter(c => c !== chapter)
        : [...prev, chapter]
    );
  };

  const handleGenerate = async () => {
    if (selectedChapters.length === 0) {
      alert("Please select at least one chapter.");
      return;
    }

    setIsGenerating(true);
    try {
      const test = await generateTestContent(selectedSubject, selectedChapters, difficulty);
      setGeneratedTest(test);
    } catch (error) {
      console.error(error);
      alert("Failed to generate test. Please check your API key.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    // In a browser environment, we simulate gallery permission/download
    // by triggering the print dialog which allows "Save as PDF"
    // or by using html2canvas logic (though discouraged in requirements if not standard)
    // We'll use the native Print to PDF which is the most reliable for A4 accuracy.
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Sidebar - Control Panel */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            C
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">{SCHOOL_NAME}</h1>
            <p className="text-xs text-gray-500 font-medium">Class 10th PTB Exam Portal</p>
          </div>
        </div>

        <div className="flex gap-3">
          {generatedTest && (
            <>
              <button 
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                <PrintIcon /> Print A4
              </button>
              <button 
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-sm font-semibold text-white hover:bg-indigo-700 shadow-md shadow-indigo-100 transition"
              >
                <DownloadIcon /> Download to Gallery
              </button>
            </>
          )}
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Controls */}
        <div className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto hidden md:block">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Configuration</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Subject</label>
              <select 
                value={selectedSubject}
                onChange={handleSubjectChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
              >
                {Object.values(Subject).map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Difficulty Level</label>
              <div className="flex bg-gray-100 p-1 rounded-lg">
                {(['Easy', 'Medium', 'Hard'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setDifficulty(lvl)}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-md transition ${difficulty === lvl ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Chapters</label>
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-200">
                {PTB_SYLLABUS[selectedSubject].map(chapter => (
                  <label key={chapter} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition">
                    <input 
                      type="checkbox"
                      checked={selectedChapters.includes(chapter)}
                      onChange={() => toggleChapter(chapter)}
                      className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                    />
                    <span className="text-sm text-gray-600 font-medium">{chapter}</span>
                  </label>
                ))}
              </div>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition active:scale-95 ${isGenerating ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isGenerating ? <LoaderIcon /> : null}
              {isGenerating ? 'Drafting Paper...' : 'Generate New Test'}
            </button>
          </div>
        </div>

        {/* Viewport */}
        <div className="flex-1 bg-slate-100 p-8 overflow-y-auto flex flex-col items-center">
          {!generatedTest && !isGenerating ? (
            <div className="mt-20 text-center max-w-md">
              <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-6 text-indigo-200">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/></svg>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">No Test Generated Yet</h2>
              <p className="text-slate-500">Configure your parameters on the left and click "Generate" to create a professional PTB syllabus test sheet.</p>
              <div className="mt-8 grid grid-cols-2 gap-4 text-left">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="text-xs font-bold text-indigo-600 uppercase mb-1">Standardized</h3>
                  <p className="text-sm text-slate-600">A4 size formatted for perfect printing.</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="text-xs font-bold text-indigo-600 uppercase mb-1">AI-Powered</h3>
                  <p className="text-sm text-slate-600">Smart question picking from 10th syllabus.</p>
                </div>
              </div>
            </div>
          ) : isGenerating ? (
            <div className="mt-40 flex flex-col items-center text-center">
              <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">Generating Questions...</h2>
              <p className="text-slate-500 max-w-xs">Our AI is carefully selecting questions that match PTB standards for The Royal Cambridge.</p>
            </div>
          ) : (
            <div className="w-full max-w-[210mm] transition-all duration-500 transform scale-95 origin-top hover:scale-100">
               <TestSheet data={generatedTest!} />
            </div>
          )}
        </div>
      </main>

      {/* Mobile Configuration Overlay (Simplified) */}
      <div className="md:hidden fixed bottom-6 right-6 z-20">
        <button 
          onClick={() => alert("Please use a desktop for full configuration controls.")}
          className="w-14 h-14 bg-indigo-600 rounded-full shadow-xl flex items-center justify-center text-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
        </button>
      </div>
    </div>
  );
};

export default App;
