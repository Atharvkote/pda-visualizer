"use client"

import { create } from "zustand"
import { devtools } from "zustand/middleware"
import { PDASimulator } from "./pda-simulator"

export interface PDAState {
  name: string
  isAccepting: boolean
}

export interface PDATransition {
  id: string
  from: string
  to: string
  read: string // input symbol to read (ε for epsilon)
  pop: string // stack symbol to pop (ε for epsilon)
  push: string // string to push (ε for epsilon)
}

export interface PDA {
  id: string
  name: string
  states: PDAState[]
  inputAlphabet: string[]
  stackAlphabet: string[]
  transitions: PDATransition[]
  startState: string
  startStackSymbol: string
}

export interface ExecutionStep {
  accepted: any
  stepNumber: number
  currentState: string
  remainingInput: string
  stack: string[]
  transition?: PDATransition
  explanation: string
  configuration: string
}

export interface PDAStoreState {
  // PDA Definition
  pda: PDA | null
  setPDA: (pda: PDA) => void

  // Simulation State
  isSimulating: boolean
  currentStep: number
  executionSteps: ExecutionStep[]
  isPlaying: boolean
  playSpeed: number

  // Simulation Actions
  startSimulation: (inputString: string) => void
  stopSimulation: () => void
  stepForward: () => void
  stepBackward: () => void
  goToStep: (step: number) => void
  setPlaySpeed: (speed: number) => void
  togglePlay: () => void

  // File Management
  savedPDAs: PDA[]
  savePDA: (pda: PDA) => void
  loadPDA: (id: string) => void
  deletePDA: (id: string) => void
}

export const usePDAStore = create<PDAStoreState>()(
  devtools(
    (set, get) => ({
      // Initial state
      pda: null,
      isSimulating: false,
      currentStep: 0,
      executionSteps: [],
      isPlaying: false,
      playSpeed: 1000,
      savedPDAs: [],

      // PDA Definition
      setPDA: (pda) => set({ pda }),

      // Simulation Actions
      startSimulation: (inputString) => {
        const { pda } = get()
        if (!pda) return

        const simulator = new PDASimulator(pda)
        const result = simulator.simulate(inputString)

        set({
          isSimulating: true,
          currentStep: 0,
          executionSteps: result.steps,
          isPlaying: false,
        })
      },

      stopSimulation: () =>
        set({
          isSimulating: false,
          currentStep: 0,
          executionSteps: [],
          isPlaying: false,
        }),

      stepForward: () => {
        const { currentStep, executionSteps } = get()
        if (currentStep < executionSteps.length - 1) {
          set({ currentStep: currentStep + 1 })
        }
      },

      stepBackward: () => {
        const { currentStep } = get()
        if (currentStep > 0) {
          set({ currentStep: currentStep - 1 })
        }
      },

      goToStep: (step) => {
        const { executionSteps } = get()
        if (step >= 0 && step < executionSteps.length) {
          set({ currentStep: step })
        }
      },

      setPlaySpeed: (speed) => set({ playSpeed: speed }),

      togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),

      // File Management
      savePDA: (pda) =>
        set((state) => ({
          savedPDAs: [...state.savedPDAs.filter((p) => p.id !== pda.id), pda],
        })),

      loadPDA: (id) => {
        const { savedPDAs } = get()
        const pda = savedPDAs.find((p) => p.id === id)
        if (pda) {
          set({ pda })
        }
      },

      deletePDA: (id) =>
        set((state) => ({
          savedPDAs: state.savedPDAs.filter((p) => p.id !== id),
        })),
    }),
    { name: "pda-store" },
  ),
)
