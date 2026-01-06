import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import AnalysisView from './components/AnalysisView';
import { analyzeMarket } from './services/geminiService';
import { AnalysisState, AnalysisType, Source } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AnalysisState>({
    isLoading: false,
    rawResponse: "",
    sources: [],
    error: null,
  });

  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const handleAnalyze = useCallback(async (type: AnalysisType, query?: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null, rawResponse: "" }));
    
    let prompt = "";
    
    switch (type) {
      case AnalysisType.LATEST_LHB:
        prompt = "搜索中国最近一个交易日的龙虎榜（LHB）数据。分析机构（Jigou）净买入前5名的【主板股票】（剔除300创业板和688科创板）。分析顶级游资（Youzi）在主板市场的动向。基于数据预测明日的主板领涨股。请以专业分析师的口吻，用中文输出一份详细的分析报告。";
        break;
      case AnalysisType.SECTOR_ROTATION:
        prompt = "基于最近3天的龙虎榜数据，分析中国股市【主板市场】的板块轮动情况（不包含创业板和科创板）。哪些主板板块资金在流入，哪些在流出？请用中文详细分析。";
        break;
      default:
        prompt = "分析最新的中国股市主板市场趋势（剔除科创板和创业板）。";
    }

    try {
      const { text, sources } = await analyzeMarket(prompt);
      setState({
        isLoading: false,
        rawResponse: text,
        sources: sources,
        error: null,
      });
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "分析过程中发生意外错误。",
      }));
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-red-500/30">
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 flex flex-col md:flex-row gap-6">
        
        <Sidebar onAnalyze={handleAnalyze} isLoading={state.isLoading} />

        <main className="flex-1 min-w-0 flex flex-col gap-6">
          {/* Header Area */}
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm">
            <div>
               <h2 className="text-lg font-semibold text-white">市场情报中心 (仅主板)</h2>
               <p className="text-sm text-slate-400">
                 {lastUpdated ? `最后更新: ${lastUpdated}` : '剔除科创板(688)与创业板(300)'}
               </p>
            </div>
            
            {state.isLoading && (
              <div className="flex items-center gap-3 px-4 py-2 bg-blue-900/30 text-blue-300 rounded-lg border border-blue-800 animate-pulse">
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm font-medium">正在分析主板数据...</span>
              </div>
            )}
          </header>

          {/* Content Area */}
          <div className="flex-1">
             {state.error && (
                <div className="bg-red-900/20 border border-red-800 text-red-200 p-6 rounded-xl mb-6">
                  <h3 className="font-bold mb-2">分析失败</h3>
                  <p>{state.error}</p>
                </div>
             )}

             {!state.rawResponse && !state.isLoading && !state.error && (
               <div className="h-[400px] flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/50">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                 </svg>
                 <p className="text-lg font-medium">等待指令</p>
                 <p className="text-sm">请在左侧选择分析模式以开始（自动过滤300/688标的）。</p>
               </div>
             )}

             {state.rawResponse && (
                <AnalysisView content={state.rawResponse} sources={state.sources} />
             )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;