export interface Source {
  title: string;
  uri: string;
}

export interface StockPrediction {
  code: string;
  name: string;
  reason: string;
  buyInflow: string; // e.g. "Net Buy 50M"
  confidence: number; // 0-100
  tags: string[];
}

export interface AnalysisState {
  isLoading: boolean;
  rawResponse: string; // Markdown content
  sources: Source[];
  error: string | null;
}

export enum AnalysisType {
  LATEST_LHB = "LATEST_LHB", // Analyze yesterday's list
  SPECIFIC_STOCK = "SPECIFIC_STOCK", // Analyze a specific stock code
  SECTOR_ROTATION = "SECTOR_ROTATION" // Analyze sector flows
}