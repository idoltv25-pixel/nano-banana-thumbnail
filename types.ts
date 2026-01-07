
export interface ThumbnailData {
  id: string;
  url: string;
  prompt: string;
}

export interface GenerationState {
  isAnalyzing: boolean;
  isGenerating: boolean;
  error: string | null;
  thumbnails: ThumbnailData[];
}
