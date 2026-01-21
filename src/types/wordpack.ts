export interface WordPair {
  a: string;
  b: string;
}

export interface Category {
  id: string;
  name: string;
  words: string[];
  pairs: WordPair[];
}

export interface WordPack {
  packName: string;
  categories: Category[];
}

export type GameMode = 'no-word' | 'different-word';

export interface PlayerAssignment {
  playerName: string;
  isImposter: boolean;
  word: string | null;
}

export interface SetupSettings {
  players: string[];
  imposterOdds: number; // 0-100 percentage chance each player is imposter
  mode: GameMode;
  selectedCategory: string;
}

export type GamePhase = 
  | 'setup'
  | 'reveal'
  | 'card'
  | 'discussion'
  | 'voting'
  | 'results';

export type CardState = 'hidden' | 'revealed' | 'rehidden';
