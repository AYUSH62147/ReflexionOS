import { create } from 'zustand'
import { Agent, Run, Trace, Evaluation, Improvement } from '@/types'

interface RunPoint {
    score: number
    label: string
}

interface AppState {
    agents: Agent[]
    runs: Run[]
    traces: Trace[]
    evaluations: Evaluation[]
    improvements: Improvement[]

    // Agent memory (strategies learned from reflection)
    agentMemory: Record<string, string[]>
    recordMemory: (agentId: string, strategy: string) => void

    // Run history for trend chart
    runHistory: RunPoint[]
    recordRunScore: (score: number, label: string) => void

    // Selected scenario
    selectedScenario: string | null
    setSelectedScenario: (id: string | null) => void

    // Actions
    setAgents: (agents: Agent[]) => void
    addRun: (run: Run) => void
    updateRun: (id: string, updates: Partial<Run>) => void
    addTrace: (trace: Trace) => void
    addEvaluation: (evaluation: Evaluation) => void
    addImprovement: (improvement: Improvement) => void

    // Selection
    selectedRunId: string | null
    setSelectedRunId: (id: string | null) => void
}

export const useAppStore = create<AppState>((set) => ({
    agents: [
        { id: 'agent-1', name: 'LogicSolver-v2', created_at: new Date().toISOString() },
        { id: 'agent-2', name: 'ResearchBot', created_at: new Date().toISOString() },
    ],
    runs: [],
    traces: [],
    evaluations: [],
    improvements: [],

    agentMemory: {},
    runHistory: [],
    selectedScenario: null,
    selectedRunId: null,

    recordMemory: (agentId, strategy) => set((state) => ({
        agentMemory: {
            ...state.agentMemory,
            [agentId]: [...(state.agentMemory[agentId] ?? []).slice(-4), strategy],
        }
    })),

    recordRunScore: (score, label) => set((state) => ({
        runHistory: [...state.runHistory.slice(-9), { score, label }]
    })),

    setSelectedScenario: (id) => set({ selectedScenario: id }),
    setAgents: (agents) => set({ agents }),
    addRun: (run) => set((state) => ({ runs: [run, ...state.runs] })),
    updateRun: (id, updates) => set((state) => ({
        runs: state.runs.map((r) => r.id === id ? { ...r, ...updates } : r)
    })),
    addTrace: (trace) => set((state) => ({ traces: [...state.traces, trace] })),
    addEvaluation: (evaluation) => set((state) => ({
        evaluations: [...state.evaluations, evaluation]
    })),
    addImprovement: (improvement) => set((state) => ({
        improvements: [...state.improvements, improvement]
    })),
    setSelectedRunId: (id) => set({ selectedRunId: id }),
}))
