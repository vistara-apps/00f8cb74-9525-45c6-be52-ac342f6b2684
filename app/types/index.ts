export interface User {
  userId: string;
  farcasterProfile?: string;
  paymentHistory: Transaction[];
}

export interface GeneratedTrack {
  trackId: string;
  userId: string;
  prompt: string;
  genre: string;
  mood: string;
  parameters: MusicParameters;
  audioFileUrl?: string;
  createdAt: Date;
  status: 'generating' | 'complete' | 'error';
}

export interface MusicParameters {
  tempo: number; // BPM
  key: string;
  duration: number; // seconds
  instruments: string[];
  energy: number; // 0-100
  complexity: number; // 0-100
}

export interface Transaction {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'complete' | 'failed';
  createdAt: Date;
}

export interface MusicGenerationRequest {
  prompt: string;
  genre: string;
  mood: string;
  parameters: MusicParameters;
}
