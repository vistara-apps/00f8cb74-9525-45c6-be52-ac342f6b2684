// Music Generation Types
export interface MusicParameters {
  tempo: number;
  energy: number;
  complexity: number;
  duration: number;
}

export interface MusicGenerationRequest {
  prompt: string;
  genre: string;
  mood: string;
  parameters: MusicParameters;
}

export interface GeneratedTrack {
  trackId: string;
  userId: string;
  prompt: string;
  genre: string;
  mood: string;
  parameters: MusicParameters;
  audioFileUrl?: string;
  status: 'generating' | 'completed' | 'failed';
  createdAt: Date;
}

