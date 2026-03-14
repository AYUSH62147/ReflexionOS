"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowUpRight } from 'lucide-react'

interface ComparisonChartProps {
    before: number
    after: number
}

export function ComparisonChart({ before, after }: ComparisonChartProps) {
    const delta = ((after - before) / before * 100).toFixed(0)

    return (
        <Card className="overflow-hidden">
            <CardHeader className="py-3 px-4 border-b">
                <CardTitle className="text-sm font-medium flex items-center justify-between">
                    Improvement Delta
                    <span className="text-success flex items-center text-xs font-bold">
                        <ArrowUpRight className="w-3 h-3 mr-1" />
                        +{delta}%
                    </span>
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <div className="flex justify-between text-[10px] text-muted-foreground uppercase font-bold">
                            <span>Baseline Run</span>
                            <span>{(before * 100).toFixed(0)}%</span>
                        </div>
                        <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                            <div
                                className="h-full bg-slate-400 transition-all duration-1000"
                                style={{ width: `${before * 100}%` }}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-[10px] text-improvement uppercase font-bold">
                            <span>Improved Run</span>
                            <span>{(after * 100).toFixed(0)}%</span>
                        </div>
                        <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                            <div
                                className="h-full bg-improvement transition-all duration-1000 shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                                style={{ width: `${after * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
