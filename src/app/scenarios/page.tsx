"use client"

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { SCENARIOS } from '@/lib/scenarios'
import { useAppStore } from '@/lib/store'
import { ArrowRight, Zap, Target, TrendingUp } from 'lucide-react'

export default function ScenariosPage() {
    const router = useRouter()
    const setSelectedScenario = useAppStore((s) => s.setSelectedScenario)

    const handleSelect = (scenarioId: string) => {
        setSelectedScenario(scenarioId)
        router.push('/run')
    }

    const difficultyColor: Record<string, string> = {
        Easy: 'text-success border-success/30 bg-success/10',
        Medium: 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
        Hard: 'text-failure border-failure/30 bg-failure/10',
    }

    return (
        <div className="space-y-8">
            {/* Hero */}
            <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-indigo-950/50 to-purple-950/30 p-8">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.15),transparent_70%)]" />
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                        <span className="text-xs font-mono text-success uppercase tracking-widest">6 scenarios available</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        <span className="gradient-text">Scenario Library</span>
                    </h1>
                    <p className="text-muted-foreground mt-2 max-w-2xl">
                        Select a real-world challenge to demonstrate ReflexionOS&apos;s self-improvement loop.
                        Each scenario is crafted with a specific failure mode and recovery strategy.
                    </p>
                </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4">
                {[
                    { label: 'Domains Covered', value: '6', icon: Target, color: 'text-primary' },
                    { label: 'Avg. Improvement', value: '+59%', icon: TrendingUp, color: 'text-success' },
                    { label: 'Autonomous Cycles', value: '∞', icon: Zap, color: 'text-improvement' },
                ].map(({ label, value, icon: Icon, color }, i) => (
                    <motion.div
                        key={label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass rounded-xl p-4 flex items-center gap-4"
                    >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center bg-white/5 ${color}`}>
                            <Icon className="w-5 h-5" />
                        </div>
                        <div>
                            <div className={`text-2xl font-bold ${color}`}>{value}</div>
                            <div className="text-xs text-muted-foreground">{label}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Scenario cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {SCENARIOS.map((scenario, i) => (
                    <motion.div
                        key={scenario.id}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 + 0.2, type: 'spring', stiffness: 260, damping: 24 }}
                        whileHover={{ y: -4 }}
                        className="group glass rounded-xl p-5 cursor-pointer border border-white/5 hover:border-white/15 transition-all"
                        onClick={() => handleSelect(scenario.id)}
                    >
                        {/* Domain pill + difficulty */}
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 text-muted-foreground">
                                {scenario.domain}
                            </span>
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${difficultyColor[scenario.difficulty]}`}>
                                {scenario.difficulty}
                            </span>
                        </div>

                        {/* Icon + title */}
                        <div className="flex items-start gap-3 mb-3">
                            <div className="text-3xl leading-none">{scenario.icon}</div>
                            <div>
                                <h3 className="font-semibold text-sm leading-tight">{scenario.title}</h3>
                                <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{scenario.description}</p>
                            </div>
                        </div>

                        {/* Expected delta */}
                        <div className="mt-4 space-y-1">
                            <div className="flex items-center justify-between text-[10px]">
                                <span className="text-muted-foreground uppercase font-semibold tracking-wider">Expected improvement</span>
                                <span className="text-success font-bold">+{scenario.expectedDelta}%</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full rounded-full"
                                    style={{ background: scenario.color }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${scenario.expectedDelta}%` }}
                                    transition={{ delay: i * 0.08 + 0.5, duration: 0.8, ease: 'easeOut' }}
                                />
                            </div>
                        </div>

                        <button className="mt-4 w-full flex items-center justify-center gap-2 text-xs font-semibold py-2 rounded-lg bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-foreground transition-all group-hover:bg-primary/10 group-hover:text-primary border border-transparent group-hover:border-primary/20">
                            Launch Scenario
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
