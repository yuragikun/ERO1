export interface Episode {
  id: string;
  title: string;
  description: string;
  duration: string;
  date: string;
  coverImage: string;
  audioUrl: string; // In a real app, this would be a real mp3 url
  tags: string[];
}

export interface PlaybackState {
  currentEpisode: Episode | null;
  isPlaying: boolean;
  progress: number; // 0 to 100
}

export enum Tab {
  RECRUITMENT = 'RECRUITMENT',
  EPISODES = 'EPISODES',
  CONFESSION = 'CONFESSION',
  ABOUT = 'ABOUT'
}