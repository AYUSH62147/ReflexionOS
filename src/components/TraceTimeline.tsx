"use client"

import { Trace } from '@/types'
import { cn } from '@/lib/utils'
import {
    CheckCircle2,
    XCircle,
    MessageSquare,
    Zap,
    Info
} from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'

interface TraceTimelineProps {
    traces: Trace[]
    className?: string
}

export function TraceTimeline({ traces, className }: TraceTimelineProps) {
    return (
        <ScrollArea className={cn("h-full pr-4", className)}>
            <div className="space-y-4 relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-border ml-[1px]" />

                {traces.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-64 text-muted-foreground gap-2">
                        <Info className="w-8 h-8 opacity-20" />
                        <p className="text-sm">Waiting for execution to start...</p>
                    </div>
                )}

                {traces.map((trace) => (
                    <div key={trace.id} className="relative pl-10 group">
                        <div className={cn(
                            "absolute left-0 top-1 w-9 h-9 flex items-center justify-center rounded-full bg-background border z-10 transition-colors",
                            trace.type === 'error' ? "text-failure border-failure/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]" :
                                trace.type === 'improvement' ? "text-improvement border-improvement/50 shadow-[0_0_10px_rgba(168,85,247,0.2)]" :
                                    "text-primary border-border"
                        )}>
                            {trace.type === 'error' ? <XCircle className="w-5 h-5" /> :
                                trace.type === 'improvement' ? <Zap className="w-5 h-5 fill-improvement" /> :
                                    trace.type === 'observation' ? <CheckCircle2 className="w-5 h-5" /> :
                                        <MessageSquare className="w-5 h-5" />}
                        </div>

                        <div className="space-y-1 pb-4">
                            <div className="flex items-center justify-between gap-4">
                                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Step {trace.step_index + 1} &mdash; {trace.type}
                                </span>
                                <span className="text-[10px] text-muted-foreground font-mono">
                                    {new Date(trace.timestamp).toLocaleTimeString()}
                                </span>
                            </div>
                            <h4 className="text-sm font-medium leading-relaxed">{trace.thought}</h4>
                            <div className="mt-2 text-xs bg-muted/50 p-2 rounded-md font-mono border border-border/50">
                                <span className="text-muted-foreground opacity-50">$</span> {trace.action}
                            </div>
                            {trace.observation && (
                                <p className="text-xs text-muted-foreground mt-2 pl-2 border-l-2 border-border italic">
                                    Observation: {trace.observation}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
    )
}
