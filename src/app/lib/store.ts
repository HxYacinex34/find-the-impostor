
"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Player = {
  id: string;
  name: string;
  role?: 'civilian' | 'impostor';
  votes: number;
  isOut: boolean;
};

export type GameStats = {
  totalGames: number;
  impostorWins: number;
  civilianWins: number;
  playerStats: Record<string, {
    impostorCount: number;
    winCount: number;
  }>;
};

export type GameSettings = {
  impostorCount: number;
  categoryId: string;
  timerDuration: number; // in seconds, 0 for no timer
};

interface GameState {
  players: Player[];
  settings: GameSettings;
  stats: GameStats;
  currentWord: string;
  customWords: Record<string, string[]>;
  gameState: 'setup' | 'settings' | 'distribution' | 'discussion' | 'voting' | 'results';
  currentPlayerIndex: number;
  revealed: boolean;
  winner: 'impostors' | 'civilians' | null;

  // Actions
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  updatePlayer: (id: string, name: string) => void;
  setSettings: (settings: Partial<GameSettings>) => void;
  startGame: (word: string) => void;
  nextPlayer: () => void;
  setRevealed: (revealed: boolean) => void;
  finishDistribution: () => void;
  finishDiscussion: () => void;
  votePlayer: (votedId: string) => void;
  resetGame: () => void;
  updateStats: (winner: 'impostors' | 'civilians') => void;
  addCustomWord: (categoryId: string, word: string) => void;
  removeCustomWord: (categoryId: string, word: string) => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      players: [
        { id: '1', name: 'لاعب 1', votes: 0, isOut: false },
        { id: '2', name: 'لاعب 2', votes: 0, isOut: false },
        { id: '3', name: 'لاعب 3', votes: 0, isOut: false },
      ],
      settings: {
        impostorCount: 1,
        categoryId: 'all',
        timerDuration: 60,
      },
      stats: {
        totalGames: 0,
        impostorWins: 0,
        civilianWins: 0,
        playerStats: {},
      },
      currentWord: '',
      customWords: {},
      gameState: 'setup',
      currentPlayerIndex: 0,
      revealed: false,
      winner: null,

      addPlayer: (name) => set((state) => ({
        players: [...state.players, { id: Math.random().toString(36).substr(2, 9), name, votes: 0, isOut: false }]
      })),

      removePlayer: (id) => set((state) => ({
        players: state.players.filter(p => p.id !== id)
      })),

      updatePlayer: (id, name) => set((state) => ({
        players: state.players.map(p => p.id === id ? { ...p, name } : p)
      })),

      setSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),

      startGame: (word) => {
        const { players, settings } = get();
        
        // Assign roles
        const updatedPlayers = players.map(p => {
            return { ...p, role: 'civilian' as const, votes: 0, isOut: false };
        });
        
        // Pick impostors
        const impostorIndices: number[] = [];
        const maxImpostors = Math.max(1, Math.min(settings.impostorCount, players.length - 1));
        
        while (impostorIndices.length < maxImpostors) {
            const idx = Math.floor(Math.random() * updatedPlayers.length);
            if (!impostorIndices.includes(idx)) {
                impostorIndices.push(idx);
            }
        }
        
        impostorIndices.forEach(idx => {
            updatedPlayers[idx].role = 'impostor';
        });

        set({
          players: updatedPlayers,
          currentWord: word,
          gameState: 'distribution',
          currentPlayerIndex: 0,
          revealed: false,
          winner: null
        });
      },

      nextPlayer: () => set((state) => ({
        currentPlayerIndex: state.currentPlayerIndex + 1,
        revealed: false
      })),

      setRevealed: (revealed) => set({ revealed }),

      finishDistribution: () => set({ gameState: 'discussion' }),

      finishDiscussion: () => set({ gameState: 'voting' }),

      votePlayer: (votedId) => {
        const { players } = get();
        const votedPlayer = players.find(p => p.id === votedId);
        
        if (votedPlayer?.role === 'impostor') {
            set({ winner: 'civilians', gameState: 'results' });
            get().updateStats('civilians');
        } else {
            set({ winner: 'impostors', gameState: 'results' });
            get().updateStats('impostors');
        }
      },

      updateStats: (winner) => set((state) => {
        const newStats = { ...state.stats };
        newStats.totalGames += 1;
        if (winner === 'civilians') newStats.civilianWins += 1;
        else newStats.impostorWins += 1;
        
        state.players.forEach(p => {
            if (!newStats.playerStats[p.name]) {
                newStats.playerStats[p.name] = { impostorCount: 0, winCount: 0 };
            }
            if (p.role === 'impostor') {
                newStats.playerStats[p.name].impostorCount += 1;
            }
            if ((p.role === 'impostor' && winner === 'impostors') || (p.role === 'civilian' && winner === 'civilians')) {
                newStats.playerStats[p.name].winCount += 1;
            }
        });

        return { stats: newStats };
      }),

      resetGame: () => set({
        gameState: 'setup',
        currentPlayerIndex: 0,
        revealed: false,
        winner: null,
        players: get().players.map(p => ({ ...p, votes: 0, isOut: false, role: undefined }))
      }),

      addCustomWord: (categoryId, word) => set((state) => {
        const currentWords = state.customWords[categoryId] || [];
        if (currentWords.includes(word)) return state;
        return {
          customWords: {
            ...state.customWords,
            [categoryId]: [...currentWords, word]
          }
        };
      }),

      removeCustomWord: (categoryId, word) => set((state) => ({
        customWords: {
          ...state.customWords,
          [categoryId]: (state.customWords[categoryId] || []).filter(w => w !== word)
        }
      })),
    }),
    {
      name: 'find-the-impostor-storage',
      partialize: (state) => ({ 
        stats: state.stats, 
        players: state.players.map(p => ({ id: p.id, name: p.name })), 
        settings: state.settings,
        customWords: state.customWords
      }),
    }
  )
);
