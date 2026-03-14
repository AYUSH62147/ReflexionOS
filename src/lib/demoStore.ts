import { create } from 'zustand'

interface DemoStore {
    isDemoMode: boolean
    toggleDemoMode: () => void
    setDemoMode: (val: boolean) => void
}

export const useDemoStore = create<DemoStore>((set) => ({
    isDemoMode: true, // Default to demo mode for safety
    toggleDemoMode: () => set((state) => ({ isDemoMode: !state.isDemoMode })),
    setDemoMode: (val) => set({ isDemoMode: val }),
}))
