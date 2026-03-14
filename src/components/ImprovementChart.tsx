"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import { useAppStore } from '@/lib/store'

export function ImprovementChart() {
    const runHistory = useAppStore((s) => s.runHistory)

    const points = runHistory.length > 0 ? runHistory : [
        { score: 0.34, label: 'Run 1' },
        { score: 0.92, label: 'Run 2 (Improved)' },
    ]

    const W = 300
    const H = 80
    const pad = 16

    const maxScore = 1
    const xs = points.map((_, i) => pad + (i / Math.max(points.length - 1, 1)) * (W - pad * 2))
    const ys = points.map(p => H - pad - (p.score / maxScore) * (H - pad * 2))

    const pathD = xs.map((x, i) => `${i === 0 ? 'M' : 'L'} ${x} ${ys[i]}`).join(' ')
    const fillD = `${pathD} L ${xs[xs.length - 1]} ${H - pad} L ${xs[0]} ${H - pad} Z`

    return (
        <div className="w-full">
            <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-3.5 h-3.5 text-success" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Score Trend</span>
                <span className="ml-auto text-[10px] text-success font-bold">
                    +{points.length > 1 ? Math.round((points[points.length - 1].score - points[0].score) * 100) : 58}%
                </span>
            </div>

            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-20" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#22c55e" stopOpacity="0.0" />
                    </linearGradient>
                </defs>

                {/* Fill */}
                <motion.path
                    d={fillD}
                    fill="url(#chartGrad)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                />

                {/* Grid lines */}
                {[0.25, 0.5, 0.75, 1].map(v => {
                    const y = H - pad - v * (H - pad * 2)
                    return (
                        <line key={v} x1={pad} y1={y} x2={W - pad} y2={y}
                            stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                    )
                })}

                {/* Trend line */}
                <motion.path
                    d={pathD}
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, ease: 'easeInOut' }}
                />

                {/* Data points */}
                {xs.map((x, i) => (
                    <motion.circle
                        key={i}
                        cx={x}
                        cy={ys[i]}
                        r="3.5"
                        fill="#22c55e"
                        stroke="#09090b"
                        strokeWidth="2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 + i * 0.1 }}
                    />
                ))}
            </svg>

            {/* X-axis labels */}
            <div className="flex justify-between mt-1">
                {points.map((p, i) => (
                    <span key={i} className="text-[9px] font-mono text-muted-foreground">
                        {p.label}
                    </span>
                ))}
            </div>
        </div>
    )
}
