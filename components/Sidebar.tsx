import React from 'react';
import { AnalysisType } from '../types';

interface SidebarProps {
  onAnalyze: (type: AnalysisType, query?: string) => void;
  isLoading: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ onAnalyze, isLoading }) => {
  return (
    <aside className="w-full md:w-64 flex-shrink-0 flex flex-col gap-4">
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg">
        <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 mb-2">
          龙虎榜 Alpha
        </h1>
        <p className="text-xs text-slate-400 mb-6">
          AI 驱动的龙虎榜策略助手
        </p>

        <nav className="flex flex-col gap-3">
          <button
            onClick={() => onAnalyze(AnalysisType.LATEST_LHB)}
            disabled={isLoading}
            className="group relative flex items-center justify-between w-full p-3 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-all shadow-md shadow-red-900/20 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
          >
             <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            <span className="font-semibold z-10">分析最新龙虎榜</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </button>

          <button
            onClick={() => onAnalyze(AnalysisType.SECTOR_ROTATION)}
            disabled={isLoading}
            className="flex items-center justify-between w-full p-3 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg transition-all border border-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>板块资金流向</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
            </svg>
          </button>
        </nav>
      </div>

      <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 shadow-lg flex-1">
        <h3 className="text-sm font-semibold text-slate-400 mb-4">市场概况</h3>
        <div className="space-y-4">
           {/* Decorative stats - In a real app these would be dynamic */}
           <div className="flex justify-between items-center">
             <span className="text-xs text-slate-500">情绪</span>
             <span className="text-xs font-bold text-yellow-400">中性</span>
           </div>
           <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
             <div className="bg-yellow-400 h-full w-[50%]"></div>
           </div>
           
           <div className="flex justify-between items-center pt-2">
             <span className="text-xs text-slate-500">成交量</span>
             <span className="text-xs font-bold text-green-400">缩量</span>
           </div>
            <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
             <div className="bg-green-400 h-full w-[30%]"></div>
           </div>
        </div>
        
        <div className="mt-8 p-3 bg-yellow-900/20 border border-yellow-700/30 rounded text-xs text-yellow-500 leading-relaxed">
          ⚠️ <strong>免责声明:</strong> 本内容由 AI 生成，仅供参考，不构成投资建议。股市有风险，入市需谨慎。
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;