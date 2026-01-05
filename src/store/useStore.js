import { create } from 'zustand'

export const useStore = create((set) => ({
  score: 0,
  timeLeft: 300, // 5 minutes
  gameState: 'start', // 'start', 'playing', 'ended'

  incrementScore: (value) => set((state) => ({ score: state.score + value })),

  setTimeLeft: (time) => set({ timeLeft: time }),
  decrementTime: () => set((state) => ({ timeLeft: Math.max(0, state.timeLeft - 1) })),

  startGame: () => set({
    gameState: 'playing',
    score: 0,
    timeLeft: 300,
    isPaused: false
  }),

  endGame: () => set({ gameState: 'ended' }),
  restartGame: () => set({
    gameState: 'playing',
    score: 0,
    timeLeft: 300,
    isPaused: false
  }),

  joystickInput: null,
  setJoystickInput: (input) => set({ joystickInput: input }),

  isPaused: false,
  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
}))
