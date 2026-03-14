"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Brain, Zap } from 'lucide-react'
import { useAppStore } from '@/lib/store'

interface AgentMemoryProps {
    agentId?: string
}

export function AgentMemory({ agentId = 'agent-1' }: AgentMemoryProps) {
    const memory = useAppStore((s) => s.agentMemory[agentId] ?? [])

    if (memory.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-24 text-muted-foreground gap-2">
                <Brain className="w-6 h-6 opacity-20" />
                <p className="text-xs">No memories yet — run an agent to build knowledge</p>
            </div>
        )
    }

    return (
        <div className="space-y-2">
            <div className="flex items-center gap-2 mb-3">
                <Brain className="w-3.5 h-3.5 text-improvement" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    {memory.length} learned strateg{memory.length === 1 ? 'y' : 'ies'}
                </span>
            </div>
            {memory.map((mem, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg bg-improvement/5 border border-improvement/10"
                >
                    <div className="w-1.5 h-1.5 rounded-full bg-improvement mt-1.5 shrink-0" />
                    <p className="text-[11px] text-muted-foreground leading-relaxed">{mem}</p>
                    <Zap className="w-3 h-3 text-improvement shrink-0 fill-improvement opacity-50 mt-0.5" />
                </motion.div>
            ))}
            <div className="mt-3 p-2 rounded-lg bg-white/3 border border-white/5 text-center">
                <p className="text-[9px] text-muted-foreground font-mono">
                    Memories persist across all runs for this agent
                </p>
            </div>
        </div>
    )
}
