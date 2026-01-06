import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Source } from '../types';

interface AnalysisViewProps {
  content: string;
  sources: Source[];
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ content, sources }) => {
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Main Analysis Content */}
      <div className="bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700">
        <div className="prose prose-invert prose-headings:text-blue-400 prose-strong:text-red-400 max-w-none">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </div>

      {/* Sources / Grounding */}
      {sources.length > 0 && (
        <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-800">
          <h3 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">
            数据来源 (Google 搜索)
          </h3>
          <div className="flex flex-wrap gap-2">
            {sources.map((source, index) => (
              <a
                key={index}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs text-blue-300 rounded-full transition-colors border border-slate-700 truncate max-w-[200px]"
                title={source.title}
              >
                <span className="truncate">{source.title}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisView;