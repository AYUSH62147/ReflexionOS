"use client"

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { v4 as uuidv4 } from 'uuid'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    Play,
    RotateCcw,
    TrendingUp,
    AlertCircle,
    Sparkles,
    Brain,
    Shield,
    Download,
    Terminal as TerminalIcon,
    List,
    History as HistoryIcon,
    Lock
} from 'lucide-react'
import { TraceTimeline } from '@/components/TraceTimeline'
import { ReasoningGraph } from '@/components/ReasoningGraph'
import { ComparisonChart } from '@/components/ComparisonChart'
import { AgentMemory } from '@/components/AgentMemory'
import { ThinkingTerminal } from '@/components/ThinkingTerminal'
import { AgentService } from '@/services/agentLoop'
import { ReflectionService } from '@/services/reflectionService'
import { Trace, Run, Evaluation, Improvement } from '@/types'
import { useAppStore } from '@/lib/store'
import { SCENARIOS } from '@/lib/scenarios'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface AiriaResult {
    provider: string
    pipelineId?: string
    result?: {
        score: number
        grade: string
        categories: Record<string, number>
        summary: string
        airia_confidence: number
    }
}

export default function RunPage() {
    const selectedScenario = useAppStore((s) => s.selectedScenario)
    const recordMemory = useAppStore((s) => s.recordMemory)
    const recordRunScore = useAppStore((s) => s.recordRunScore)

    const scenario = selectedScenario ? SCENARIOS.find(s => s.id === selectedScenario) : SCENARIOS[0]
    const [task] = useState(scenario?.task ?? "Calculate Q3 Revenue from sales data")

    const [isRunning, setIsRunning] = useState(false)
    const [run, setRun] = useState<Run | null>(null)
    const [traces, setTraces] = useState<Trace[]>([])
    const [evaluation, setEvaluation] = useState<Evaluation | null>(null)
    const [improvement, setImprovement] = useState<Improvement | null>(null)
    const [isImprovementRun, setIsImprovementRun] = useState(false)
    const [baselineScore, setBaselineScore] = useState<number | null>(null)
    const [airiaResult, setAiriaResult] = useState<AiriaResult | null>(null)
    const [modulateResult, setModulateResult] = useState<any | null>(null)
    const [showMemory, setShowMemory] = useState(false)

    // Auto-show memory panel after improvement run
    useEffect(() => {
        if (isImprovementRun && !isRunning) {
            setTimeout(() => setShowMemory(true), 1000)
        }
    }, [isImprovementRun, isRunning])

    const handleDownload = () => {
        const content = `# ReflexionOS Case Study: ${scenario?.title}
Domain: ${scenario?.domain}
Difficulty: ${scenario?.difficulty}

## Initial Performance
Score: ${((baselineScore || 0) * 100).toFixed(0)}%
Failure Mode: ${scenario?.failureMode}

## Reflection & Strategy
Insight: ${improvement?.new_strategy}

## Improved Performance
Score: ${((run?.score_after || 0) * 100).toFixed(0)}%
Improvement Delta: ${(((run?.score_after || 0) - (baselineScore || 0)) * 100).toFixed(0)}%

## Execution Steps
${traces.map(t => `- Step ${t.step_index + 1} [${t.type}]: ${t.thought}`).join('\n')}
`
        const blob = new Blob([content], { type: 'text/markdown' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `case-study-${scenario?.id}.md`
        a.click()
    }

    const startRun = async (isRefined = false) => {
        setIsRunning(true)
        setIsImprovementRun(isRefined)
        setAiriaResult(null)
        setModulateResult(null)
        setShowMemory(false)
        if (!isRefined) {
            setEvaluation(null)
            setImprovement(null)
            setTraces([])
            setBaselineScore(null)
        }

        const runId = uuidv4()
        const newRun: Run = {
            id: runId,
            agent_id: 'agent-1',
            task,
            status: 'running',
            created_at: new Date().toISOString()
        }
        setRun(newRun)

        const collectedTraces: Trace[] = []
        const finalScore = await AgentService.runMockLoop(runId, (trace) => {
            collectedTraces.push(trace)
            setTraces(prev => [...prev, trace])
        }, isRefined)

        // Airia evaluation  
        const errorCount = collectedTraces.filter(t => t.type === 'error').length
        const airiaResponse = await fetch('/api/airia-evaluate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ task, agentOutput: finalScore, context: { errorCount, isRefined } })
        }).then(r => r.json()).catch(() => null)
        setAiriaResult(airiaResponse)

        // Modulate Policy Guard
        const modulateResponse = await fetch('/api/modulate-shield', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                thought: collectedTraces[collectedTraces.length - 1]?.thought || "",
                action: collectedTraces[collectedTraces.length - 1]?.action || ""
            })
        }).then(r => r.json()).catch(() => null)
        setModulateResult(modulateResponse)

        const evalResult = ReflectionService.evaluate(runId, collectedTraces.length, isRefined ? 0 : 1)
        setEvaluation(evalResult)

        if (!isRefined) {
            const improveResult = ReflectionService.reflect(runId, evalResult)
            setImprovement(improveResult)
            setBaselineScore(finalScore)
            recordRunScore(finalScore, `Run ${Date.now()}`)
        } else {
            // Record learned strategy in agent memory
            if (improvement?.new_strategy) {
                recordMemory('agent-1', improvement.new_strategy)
            }
            recordRunScore(finalScore, `Improved Run`)
        }

        setIsRunning(false)
        setRun(prev => prev ? { ...prev, status: isRefined ? 'improved' : 'completed', score_after: finalScore } : null)
    }

    const runLabel = isRunning
        ? (isImprovementRun ? 'Applying improvements...' : 'Running agent...')
        : (isImprovementRun ? 'Start New Run' : 'Start New Run')

    return (
        <div className="h-full flex flex-col gap-4">
            {/* Header */}
            <motion.div className="flex items-center justify-between" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center gap-3">
                    {scenario && (
                        <div className="text-2xl">{scenario.icon}</div>
                    )}
                    <div>
                        <h1 className="text-xl font-bold tracking-tight">
                            {scenario ? scenario.title : 'Agent Execution'}
                        </h1>
                        <p className="text-muted-foreground text-xs mt-0.5 max-w-md truncate">{task}</p>
                    </div>
                    {scenario && (
                        <Badge variant={"outline" as any} className="text-xs" {...({} as any)}>
                            {scenario.domain}
                        </Badge>
                    )}
                    {modulateResult && (
                        <Badge
                            variant={"outline" as any}
                            className={`text-[10px] gap-1.5 ${modulateResult.isSafe ? 'text-success border-success/30 bg-success/10' : 'text-failure border-failure/30 bg-failure/10'}`}
                            {...({} as any)}
                        >
                            <Lock className="w-3 h-3" />
                            Modulate: {modulateResult.riskLevel} Risk
                        </Badge>
                    )}
                </div>
                <div className="flex gap-2 items-center">
                    {isImprovementRun && !isRunning && (
                        <Button variant={"outline" as any} size={"sm" as any} className="bg-success/10 text-success border-success/30 hover:bg-success/20 h-8 font-semibold" onClick={handleDownload} {...({} as any)}>
                            <Download className="w-3.5 h-3.5 mr-2" />
                            Download Case Study
                        </Button>
                    )}
                    {/* Memory toggle */}
                    <button
                        onClick={() => setShowMemory(!showMemory)}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-improvement/10 border border-improvement/20 text-improvement text-xs font-semibold hover:bg-improvement/20 transition-all h-8"
                    >
                        <Brain className="w-3.5 h-3.5" />
                        Memory
                    </button>
                    {improvement && !isRunning && !isImprovementRun && (
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                            <Button variant={"outline" as any} className="bg-improvement/10 text-improvement border-improvement/30 hover:bg-improvement/20 hover:text-improvement text-xs h-8 font-semibold" onClick={() => startRun(true)} {...({} as any)}>
                                <RotateCcw className="w-3.5 h-3.5 mr-2" />
                                Apply &amp; Re-run
                            </Button>
                        </motion.div>
                    )}
                    <Button disabled={isRunning} onClick={() => startRun()} size={"sm" as any} className="h-8 font-semibold shadow-lg shadow-primary/20" {...({} as any)}>
                        {isRunning ? (
                            <motion.div className="flex items-center gap-2" animate={{ opacity: [1, 0.5, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                                <Sparkles className="w-3.5 h-3.5" />
                                {runLabel}
                            </motion.div>
                        ) : (
                            <>
                                <Play className="w-3.5 h-3.5 mr-2" />
                                {runLabel}
                            </>
                        )}
                    </Button>
                </div>
            </motion.div>

            {/* Sponsor Row: Airia \u0026 Modulate */}
            <AnimatePresence>
                {(airiaResult || modulateResult) && (
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        {airiaResult && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-3 px-4 py-2 rounded-xl bg-indigo-950/40 border border-indigo-500/20"
                            >
                                <Shield className="w-4 h-4 text-indigo-400 shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Airia Enterprise Evaluation</span>
                                    <p className="text-[11px] text-muted-foreground truncate">{airiaResult.result?.summary}</p>
                                </div>
                                {airiaResult.result && (
                                    <div className="flex items-center gap-2 shrink-0">
                                        <span className="text-lg font-bold text-indigo-400">{airiaResult.result.grade}</span>
                                        <span className="text-xs text-muted-foreground">({airiaResult.result.score}/100)</span>
                                    </div>
                                )}
                            </motion.div>
                        )}
                        {modulateResult && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex items-center gap-3 px-4 py-2 rounded-xl border ${modulateResult.isSafe ? 'bg-success/5 border-success/20' : 'bg-failure/5 border-failure/20'}`}
                            >
                                <Lock className={`w-4 h-4 shrink-0 ${modulateResult.isSafe ? 'text-success' : 'text-failure'}`} />
                                <div className="flex-1 min-w-0">
                                    <span className={`text-[10px] font-bold uppercase tracking-widest ${modulateResult.isSafe ? 'text-success' : 'text-failure'}`}>Modulate Policy Shield</span>
                                    <p className="text-[11px] text-muted-foreground truncate">{modulateResult.summary}</p>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className={`text-[10px] font-bold ${modulateResult.isSafe ? 'text-success' : 'text-failure'}`}>{modulateResult.riskLevel} RISK</span>
                                </div>
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
                {/* Left: Graph + Comparison */}
                <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
                    <Card className="flex-1 flex flex-col min-h-0 overflow-hidden glass border-white/5">
                        <CardHeader className="py-3 px-4 border-b border-white/5 flex flex-row items-center justify-between shrink-0">
                            <CardTitle className="text-sm font-medium">Reasoning Graph</CardTitle>
                            {isImprovementRun && <Badge variant={"secondary" as any} className="bg-improvement/10 text-improvement border-improvement/20 text-[10px]" {...({} as any)}>Refined Iteration</Badge>}
                            {isRunning && (
                                <motion.div className="flex items-center gap-1.5" animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    <span className="text-[10px] text-primary font-mono">Live</span>
                                </motion.div>
                            )}
                        </CardHeader>
                        <CardContent className="flex-1 p-0 relative">
                            <ReasoningGraph traces={traces} />
                        </CardContent>
                    </Card>

                    {evaluation && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-52 shrink-0">
                            <Tabs defaultValue="eval" className="w-full flex flex-col">
                                <TabsList className="bg-black/40 border border-white/10 w-full justify-start h-8 p-0.5">
                                    <TabsTrigger value="eval" className="text-[10px] py-1">Evaluation</TabsTrigger>
                                    <TabsTrigger value="history" className="gap-2 text-[10px] py-1"><HistoryIcon className="w-3 h-3" /> Strategy History</TabsTrigger>
                                </TabsList>
                                <TabsContent value="eval" className="flex-1 mt-2">
                                    {isImprovementRun && baselineScore !== null ? (
                                        <ComparisonChart before={baselineScore} after={run?.score_after ?? 0} />
                                    ) : (
                                        <Card className="h-full border-l-4 border-l-success glass border-white/5">
                                            <CardHeader className="py-2 px-3 flex flex-row items-center justify-between">
                                                <CardTitle className="text-[10px] uppercase font-bold text-muted-foreground">Evaluation Score</CardTitle>
                                                <TrendingUp className="w-3 h-3 text-success" />
                                            </CardHeader>
                                            <CardContent>
                                                <div className="text-4xl font-bold mb-1 tracking-tighter">{(evaluation.score * 100).toFixed(0)}<span className="text-xl text-muted-foreground">%</span></div>
                                                <p className="text-[10px] text-muted-foreground leading-tight line-clamp-3">{evaluation.feedback}</p>
                                            </CardContent>
                                        </Card>
                                    )}
                                </TabsContent>
                                <TabsContent value="history" className="flex-1 mt-2">
                                    <Card className="h-full glass border-white/5 overflow-y-auto custom-scrollbar">
                                        <CardContent className="p-3">
                                            <AgentMemory agentId="agent-1" />
                                        </CardContent>
                                    </Card>
                                </TabsContent>
                            </Tabs>

                            {improvement && !isImprovementRun && (
                                <Card className="border-l-4 border-l-improvement glass border-white/5 improvement-glow h-full">
                                    <CardHeader className="py-2 px-3 flex flex-row items-center justify-between">
                                        <CardTitle className="text-[10px] uppercase font-bold text-muted-foreground">Reflection Insight</CardTitle>
                                        <AlertCircle className="w-3 h-3 text-improvement" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-[11px] font-semibold text-improvement mb-1">New Strategy:</div>
                                        <p className="text-[10px] text-muted-foreground leading-tight line-clamp-4">{improvement.new_strategy}</p>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    )}
                </div>

                {/* Right: Timeline + Terminal */}
                <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 min-h-0">
                    <Tabs defaultValue="timeline" className="flex-1 flex flex-col min-h-0">
                        <TabsList className="bg-black/40 border border-white/10 w-fit self-end mb-2 h-8 p-0.5">
                            <TabsTrigger value="timeline" className="gap-2 text-[10px] py-1"><List className="w-3 h-3" /> Timeline</TabsTrigger>
                            <TabsTrigger value="terminal" className="gap-2 text-[10px] py-1"><TerminalIcon className="w-3 h-3" /> Kernel</TabsTrigger>
                        </TabsList>
                        <TabsContent value="timeline" className="flex-1 mt-0 min-h-0">
                            <Card className="h-full flex flex-col overflow-hidden glass border-white/5">
                                <CardHeader className="py-2.5 px-4 border-b border-white/5 shrink-0 flex flex-row items-center justify-between">
                                    <CardTitle className="text-sm font-medium">Execution Trace</CardTitle>
                                    <span className="text-[10px] font-mono text-muted-foreground">{traces.length} events logged</span>
                                </CardHeader>
                                <CardContent className="flex-1 overflow-hidden p-4">
                                    <TraceTimeline traces={traces} />
                                </CardContent>
                            </Card>
                        </TabsContent>
                        <TabsContent value="terminal" className="flex-1 mt-0 min-h-0">
                            <ThinkingTerminal traces={traces} isRunning={isRunning} />
                        </TabsContent>
                    </Tabs>

                    {/* Agent Memory panel (Side) */}
                    <AnimatePresence>
                        {showMemory && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="shrink-0"
                            >
                                <Card className="glass border-improvement/20">
                                    <CardHeader className="py-2.5 px-4 border-b border-white/5">
                                        <CardTitle className="text-sm font-medium text-improvement flex items-center gap-2">
                                            <Brain className="w-4 h-4" />
                                            Active Context
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-4">
                                        <AgentMemory agentId="agent-1" />
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}
