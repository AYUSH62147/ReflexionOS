"use client"

import React, { useMemo } from 'react'
import ReactFlow, {
    Background,
    Controls,
    Node,
    Edge,
    MarkerType
} from 'reactflow'
import 'reactflow/dist/style.css'
import { Trace } from '@/types'

interface ReasoningGraphProps {
    traces: Trace[]
}

const nodeStyles: Record<string, React.CSSProperties> = {
    reasoning: { background: '#f8fafc', border: '1px solid #e2e8f0', color: '#64748b' },
    action: { background: '#f0f9ff', border: '1px solid #bae6fd', color: '#0369a1' },
    observation: { background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#15803d' },
    error: { background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626' },
    improvement: { background: '#faf5ff', border: '1px solid #e9d5ff', color: '#7e22ce' },
}

export function ReasoningGraph({ traces }: ReasoningGraphProps) {
    const nodes = React.useMemo(() => traces.map((trace, index) => ({
        id: trace.id,
        position: { x: 250, y: index * 120 },
        data: {
            label: (
                <div className="text-[10px] p-2 max-w-[150px]">
                    <div className="font-bold uppercase opacity-50 mb-1">{trace.type}</div>
                    <div className="truncate">{trace.thought}</div>
                </div>
            )
        },
        style: {
            ...nodeStyles[trace.type] || nodeStyles.reasoning,
            borderRadius: '8px',
            fontSize: '10px',
            width: 150
        }
    })), [traces])

    const edges = React.useMemo(() => {
        const result: Edge[] = []
        for (let i = 0; i < traces.length - 1; i++) {
            result.push({
                id: `e${traces[i].id}-${traces[i + 1].id}`,
                source: traces[i].id,
                target: traces[i + 1].id,
                animated: true,
                markerEnd: {
                    type: MarkerType.ArrowClosed,
                    color: '#cbd5e1'
                },
                style: { stroke: '#cbd5e1' }
            })
        }
        return result
    }, [traces])

    return (
        <div className="w-full h-full bg-slate-50 border rounded-xl overflow-hidden">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                fitView
            >
                <Background gap={20} size={1} />
                <Controls />
            </ReactFlow>
        </div>
    )
}
