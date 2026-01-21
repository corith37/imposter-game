import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  GameMode, 
  GamePhase, 
  PlayerAssignment, 
  SetupSettings, 
  Category,
  CardState 
} from '../types/wordpack';
import { pickImpostersByOdds, pickWord, pickPair, shuffleArray } from '../utils/random';
import defaultPack from '../wordpacks/default.json';
import { loadCustomPacks, mergeCategories, saveSettings, loadSettings } from '../utils/storage';

interface GameState {
  // Setup state
  players: string[];
  imposterOdds: number; // 0-100 percentage
  mode: GameMode;
  selectedCategoryId: string;
  
  // Round state
  phase: GamePhase;
  assignments: PlayerAssignment[];
  crewWord: string;
  imposterWord: string | null;
  categoryName: string; // Store category name for imposters to see
  imposterNames: string[]; // Store list of all imposters for them to see each other
  
  // Reveal tracking
  viewedPlayers: string[];
  currentViewer: string | null;
  cardState: CardState;
  
  // Voting
  votes: Record<string, string>;
  currentVoter: string | null;
  votingOrder: string[];
  votingIndex: number;
  
  // Discussion
  discussionOrder: string[];
  
  // Categories
  categories: Category[];
  
  // Actions
  addPlayer: (name: string) => void;
  removePlayer: (name: string) => void;
  setImposterOdds: (odds: number) => void;
  setMode: (mode: GameMode) => void;
  setSelectedCategory: (categoryId: string) => void;
  
  startGame: () => void;
  
  selectPlayer: (name: string) => void;
  revealCard: () => void;
  hideCard: () => void;
  backToNames: () => void;
  
  startDiscussion: () => void;
  startVoting: () => void;
  submitVote: (votedFor: string) => void;
  
  showResults: () => void;
  playAgain: () => void;
  resetGame: () => void;
  
  loadCategories: () => void;
}

const getInitialSettings = (): Partial<SetupSettings> => {
  const saved = loadSettings();
  return saved || {};
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      // Initial setup state
      players: getInitialSettings().players || [],
      imposterOdds: getInitialSettings().imposterOdds ?? 20, // Default 20% chance per player
      mode: getInitialSettings().mode || 'no-word',
      selectedCategoryId: getInitialSettings().selectedCategory || 'animals',
      
      // Round state
      phase: 'setup',
      assignments: [],
      crewWord: '',
      imposterWord: null,
      categoryName: '',
      imposterNames: [],
      
      // Reveal tracking
      viewedPlayers: [],
      currentViewer: null,
      cardState: 'hidden',
      
      // Voting
      votes: {},
      currentVoter: null,
      votingOrder: [],
      votingIndex: 0,
      
      // Discussion
      discussionOrder: [],
      
      // Categories (loaded from default + custom)
      categories: defaultPack.categories as Category[],
      
      // Setup actions
      addPlayer: (name: string) => {
        const trimmed = name.trim();
        if (trimmed && !get().players.includes(trimmed)) {
          set(state => ({ players: [...state.players, trimmed] }));
        }
      },
      
      removePlayer: (name: string) => {
        set(state => ({ players: state.players.filter(p => p !== name) }));
      },
      
      setImposterOdds: (odds: number) => {
        set({ imposterOdds: Math.max(0, Math.min(100, odds)) });
      },
      
      setMode: (mode: GameMode) => {
        set({ mode });
      },
      
      setSelectedCategory: (categoryId: string) => {
        set({ selectedCategoryId: categoryId });
      },
      
      // Game flow
      startGame: () => {
        const { players, imposterOdds, mode, selectedCategoryId, categories } = get();
        const category = categories.find(c => c.id === selectedCategoryId);
        if (!category) return;
        
        // Save settings for next time
        saveSettings({
          players,
          imposterOdds,
          mode,
          selectedCategory: selectedCategoryId,
        });
        
        // Pick imposters based on odds (can be 0 to all players)
        const imposters = pickImpostersByOdds(players, imposterOdds);
        const imposterNames = Array.from(imposters);
        
        // Pick words
        let crewWord: string;
        let imposterWord: string | null = null;
        
        if (mode === 'no-word') {
          crewWord = pickWord(category.words);
        } else {
          const pair = pickPair(category.pairs);
          crewWord = pair.a;
          imposterWord = pair.b;
        }
        
        // Create assignments
        const assignments: PlayerAssignment[] = players.map(playerName => ({
          playerName,
          isImposter: imposters.has(playerName),
          word: imposters.has(playerName) 
            ? (mode === 'different-word' ? imposterWord : null)
            : crewWord,
        }));
        
        set({
          phase: 'reveal',
          assignments,
          crewWord,
          imposterWord,
          categoryName: category.name,
          imposterNames,
          viewedPlayers: [],
          currentViewer: null,
          cardState: 'hidden',
          votes: {},
          discussionOrder: shuffleArray(players),
        });
      },
      
      // Reveal phase
      selectPlayer: (name: string) => {
        const { viewedPlayers } = get();
        if (!viewedPlayers.includes(name)) {
          set({ currentViewer: name, phase: 'card', cardState: 'hidden' });
        }
      },
      
      revealCard: () => {
        set({ cardState: 'revealed' });
      },
      
      hideCard: () => {
        set({ cardState: 'rehidden' });
      },
      
      backToNames: () => {
        const { currentViewer, viewedPlayers, players } = get();
        if (currentViewer) {
          const newViewed = [...viewedPlayers, currentViewer];
          const allViewed = newViewed.length === players.length;
          
          set({
            viewedPlayers: newViewed,
            currentViewer: null,
            cardState: 'hidden',
            phase: allViewed ? 'discussion' : 'reveal',
          });
        }
      },
      
      // Discussion
      startDiscussion: () => {
        set({ phase: 'discussion' });
      },
      
      // Voting
      startVoting: () => {
        const { players } = get();
        const votingOrder = shuffleArray(players);
        set({
          phase: 'voting',
          votes: {},
          votingOrder,
          votingIndex: 0,
          currentVoter: votingOrder[0],
        });
      },
      
      submitVote: (votedFor: string) => {
        const { currentVoter, votes, votingOrder, votingIndex, players } = get();
        if (!currentVoter) return;
        
        const newVotes = { ...votes, [currentVoter]: votedFor };
        const nextIndex = votingIndex + 1;
        const allVoted = nextIndex >= players.length;
        
        set({
          votes: newVotes,
          votingIndex: nextIndex,
          currentVoter: allVoted ? null : votingOrder[nextIndex],
          phase: allVoted ? 'results' : 'voting',
        });
      },
      
      showResults: () => {
        set({ phase: 'results' });
      },
      
      playAgain: () => {
        set({
          phase: 'setup',
          assignments: [],
          crewWord: '',
          imposterWord: null,
          categoryName: '',
          imposterNames: [],
          viewedPlayers: [],
          currentViewer: null,
          cardState: 'hidden',
          votes: {},
          currentVoter: null,
          votingOrder: [],
          votingIndex: 0,
        });
      },
      
      resetGame: () => {
        set({
          players: [],
          imposterOdds: 20,
          mode: 'no-word',
          selectedCategoryId: 'animals',
          phase: 'setup',
          assignments: [],
          crewWord: '',
          imposterWord: null,
          categoryName: '',
          imposterNames: [],
          viewedPlayers: [],
          currentViewer: null,
          cardState: 'hidden',
          votes: {},
          currentVoter: null,
          votingOrder: [],
          votingIndex: 0,
        });
      },
      
      loadCategories: () => {
        const customPacks = loadCustomPacks();
        const merged = mergeCategories(defaultPack as unknown as import('../types/wordpack').WordPack, customPacks);
        set({ categories: merged });
      },
    }),
    {
      name: 'imposter-game-storage',
      partialize: (state) => ({
        players: state.players,
        imposterOdds: state.imposterOdds,
        mode: state.mode,
        selectedCategoryId: state.selectedCategoryId,
      }),
    }
  )
);
