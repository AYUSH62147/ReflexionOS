"use client"

import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal, Cpu, Database, Globe, Lock } from 'lucide-react'
import { Trace } from '@/types'

interface ThinkingTerminalProps {
    traces: Trace[]
    isRunning: boolean
}

export function ThinkingTerminal({ traces, isRunning }: ThinkingTerminalProps) {
    const scrollRef = useRef<HTMLDivElement>(null)
    const [logs, setLogs] = useState<string[]>([])

    useEffect(() => {
        if (traces.length > 0) {
            const lastTrace = traces[traces.length - 1]
            const timestamp = new Date().toLocaleTimeString([], { hour12: false, fractionalSecondDigits: 2 })

            let systemLog = ""
            if (lastTrace.type === 'action') systemLog = `\u003e EXECUTING: ${lastTrace.action}`
            else if (lastTrace.type === 'observation') systemLog = `\u003e RECEIVED: ${lastTrace.observation.slice(0, 50)}...`
            else if (lastTrace.type === 'error') systemLog = `! CRITICAL_ERROR: ${lastTrace.observation}`
            else if (lastTrace.type === 'improvement') systemLog = `\u2728 OPTIMIZING: ${lastTrace.thought.slice(0, 50)}...`
            else systemLog = `* THINKING: ${lastTrace.thought.slice(0, 50)}...`

            setLogs(prev => [...prev, `[${timestamp}] ${systemLog}`].slice(-50))
        }
    }, [traces]) // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [logs])

    return (
        <div className="flex flex-col h-full glass border-white/10 rounded-xl overflow-hidden font-mono text-[10px]">
            <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10 bg-black/40">
                <Terminal className="w-3 h-3 text-primary" />
                <span className="text-muted-foreground uppercase tracking-widest font-bold">System Log (Kernel v2.0)</span>
                {isRunning && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        className="ml-auto flex items-center gap-1.5"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-primary uppercase tracking-widest font-bold">Processing</span>
                    </motion.div>
                )}
            </div>
            <div
                ref={scrollRef}
                className="flex-1 p-3 overflow-y-auto space-y-1 bg-black/60 custom-scrollbar"
            >
                {logs.length === 0 && !isRunning && (
                    <div className="flex flex-col items-center justify-center h-full opacity-30 gap-2">
                        <Cpu className="w-8 h-8" />
                        <p className="">AWAKENING PROTOCOL READY</p>
                    </div>
                )}
                <AnimatePresence>
                    {logs.map((log, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -5 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={log.includes('!') ? 'text-failure' : log.includes('\u2728') ? 'text-improvement' : log.includes('\u003e') ? 'text-primary' : 'text-muted-foreground'}
                        >
                            {log}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* System resources simulation */}
            <div className="px-3 py-2 border-t border-white/5 bg-black/20 grid grid-cols-3 gap-4 opacity-50">
                <div className="flex items-center gap-1.5">
                    <Database className="w-2.5 h-2.5" />
                    <span>MEM: 124MB</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Globe className="w-2.5 h-2.5" />
                    <span>TX: 12.4kbps</span>
                </div>
                <div className="flex items-center gap-1.5 font-bold">
                    <Lock className="w-2.5 h-2.5" />
                    <span>SSL: ON</span>
                </div>
            </div>
        </div>
    )
}
