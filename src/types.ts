export interface Song {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  duration: number; // in seconds
  genre: string;
  prompt?: string;
  createdAt: string;
}

export interface GenerationState {
  isGenerating: boolean;
  progress: number;
  error?: string;
}
