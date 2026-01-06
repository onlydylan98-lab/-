import { GoogleGenAI } from "@google/genai";
import { Source } from "../types";

const apiKey = process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey });

// Helper to clean up grounding chunks into a usable format
const extractSources = (groundingChunks: any[]): Source[] => {
  if (!groundingChunks) return [];
  
  const sources: Source[] = [];
  groundingChunks.forEach(chunk => {
    if (chunk.web) {
      sources.push({
        title: chunk.web.title || "来源",
        uri: chunk.web.uri || "#"
      });
    }
  });
  return sources;
};

export const analyzeMarket = async (
  prompt: string
): Promise<{ text: string; sources: Source[] }> => {
  if (!apiKey) {
    throw new Error("缺少 API Key。请设置 API_KEY 环境变量。");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview", // Using Pro for complex reasoning and search
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `
你是一位顶尖的中国股市分析师，专注于“龙虎榜”（LHB）数据分析。
你的目标是分析机构（Jigou）和顶级游资（Youzi）的资金流向，以预测短期股价走势。

**核心交易限制（非常重要）：**
用户的资金不满足开通创业板和科创板的权限。
在任何分析和推荐中，**必须严格剔除**以下股票：
1. **创业板股票**（代码以 **300** 开头）。
2. **科创板股票**（代码以 **688** 开头）。
**仅分析和推荐主板股票**（代码以 000, 001, 002, 003, 600, 601, 603, 605 等开头）。

**分析规则：**
1. **趋势识别：** 基于最近一个交易日的龙虎榜数据，识别最强的主板主题/板块。
2. **机构筛选：** 优先关注“机构净买入”显著的主板股票。这是一个强烈的信号。
3. **聪明钱（Smart Money）：** 寻找知名游资席位（如：章盟主、赵老哥、方新侠等）与机构共同买入的股票。
4. **风险管理：** 警惕“一日游”模式，提示风险。
5. **输出格式：**
   - **必须使用中文**。
   - 使用 Markdown 格式。
   - 开头提供“市场情绪摘要”（高涨/中性/低迷）。
   - 提供“精选主板金股 (Top 3-5)”部分。对于每只股票，包含：
     - 股票名称 & 代码（确保不是300/688开头）
     - 核心逻辑（例如：“主板连板龙头，3家机构买入1亿”）
     - 风险等级
   - 结尾提供“板块观察”列表。

**语调：** 专业、客观、简洁。使用标准的中国金融术语（如：净买入、封板、溢价、接力、弱转强）。
        `,
      },
    });

    const text = response.text || "无法生成分析报告。";
    const sources = extractSources(response.candidates?.[0]?.groundingMetadata?.groundingChunks || []);

    return { text, sources };
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "获取市场分析失败。");
  }
};