
import React from 'react';
import { TestData } from '../types';

interface TestSheetProps {
  data: TestData;
}

const TestSheet: React.FC<TestSheetProps> = ({ data }) => {
  return (
    <div id="test-sheet-container" className="a4-page border border-gray-200">
      {/* Header Section */}
      <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
        <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 uppercase">
          {data.schoolName}
        </h1>
        <p className="text-sm font-medium text-gray-600 mt-1 uppercase tracking-widest">
          The Hub of Excellence & Character Building
        </p>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-y-3 mb-8 text-sm">
        <div className="flex border-b border-dotted border-gray-400 pb-1">
          <span className="font-bold w-24">Student Name:</span>
          <span className="flex-1">___________________________</span>
        </div>
        <div className="flex border-b border-dotted border-gray-400 pb-1">
          <span className="font-bold w-24">Subject:</span>
          <span className="flex-1 font-semibold">{data.subject}</span>
        </div>
        <div className="flex border-b border-dotted border-gray-400 pb-1">
          <span className="font-bold w-24">Roll No:</span>
          <span className="flex-1">___________________________</span>
        </div>
        <div className="flex border-b border-dotted border-gray-400 pb-1">
          <span className="font-bold w-24">Date:</span>
          <span className="flex-1">{data.date}</span>
        </div>
        <div className="flex border-b border-dotted border-gray-400 pb-1">
          <span className="font-bold w-24">Class:</span>
          <span className="flex-1">{data.class}</span>
        </div>
        <div className="flex border-b border-dotted border-gray-400 pb-1">
          <span className="font-bold w-24">Marks:</span>
          <span className="flex-1 font-semibold">Obtained: _____ / Total: {data.totalMarks}</span>
        </div>
        <div className="col-span-2 flex border-b border-dotted border-gray-400 pb-1">
          <span className="font-bold w-24">Time:</span>
          <span className="flex-1">{data.timeAllowed}</span>
        </div>
      </div>

      {/* Questions Content */}
      <div className="space-y-6">
        {/* Objective Section */}
        {data.sections.objective && data.sections.objective.length > 0 && (
          <div>
            <h2 className="bg-gray-100 px-2 py-1 font-bold border-l-4 border-gray-800 mb-3">
              Section I: Objective (MCQs)
            </h2>
            <div className="space-y-4">
              {data.sections.objective.map((q, idx) => (
                <div key={q.id} className="text-sm">
                  <p className="font-semibold">Q{idx + 1}. {q.text} <span className="float-right font-normal">({q.marks})</span></p>
                  <div className="grid grid-cols-2 gap-2 mt-2 ml-4">
                    {q.options.map((opt, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="w-4 h-4 border border-gray-400 rounded-full inline-block"></span>
                        <span>{opt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Short Questions */}
        {data.sections.shortQuestions && data.sections.shortQuestions.length > 0 && (
          <div>
            <h2 className="bg-gray-100 px-2 py-1 font-bold border-l-4 border-gray-800 mb-3">
              Section II: Short Questions
            </h2>
            <div className="space-y-4">
              {data.sections.shortQuestions.map((q, idx) => (
                <div key={q.id} className="text-sm flex justify-between">
                  <p><span className="font-semibold">Q{idx + 1}.</span> {q.text}</p>
                  <span className="font-normal text-gray-500 min-w-[3rem] text-right">({q.marks})</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Long Questions */}
        {data.sections.longQuestions && data.sections.longQuestions.length > 0 && (
          <div>
            <h2 className="bg-gray-100 px-2 py-1 font-bold border-l-4 border-gray-800 mb-3">
              Section III: Subjective (Long Questions)
            </h2>
            <div className="space-y-4">
              {data.sections.longQuestions.map((q, idx) => (
                <div key={q.id} className="text-sm flex justify-between">
                  <p><span className="font-semibold">Q{idx + 1}.</span> {q.text}</p>
                  <span className="font-normal text-gray-500 min-w-[3rem] text-right">({q.marks})</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Instructions */}
      <div className="absolute bottom-10 left-10 right-10 text-[10px] text-gray-400 italic text-center border-t pt-2">
        Note: Use of calculator is allowed for Mathematics and Science subjects only. Integrity is expected.
      </div>
    </div>
  );
};

export default TestSheet;
