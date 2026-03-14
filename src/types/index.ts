export type RunStatus = 'running' | 'completed' | 'failed' | 'improved'

export interface Agent {
    id: string
    name: string
    created_at: string
}

export interface Run {
    id: string
    agent_id: string
    task: string
    status: RunStatus
    score_before?: number
    score_after?: number
    created_at: string
}

export interface Trace {
    id: string
    run_id: string
    step_index: number
    thought: string
    action: string
    observation: string
    type: 'reasoning' | 'action' | 'observation' | 'error' | 'improvement'
    timestamp: string
}

export interface Evaluation {
    id: string
    run_id: string
    score: number
    feedback: string
    created_at: string
}

export interface Improvement {
    id: string
    run_id: string
    improvement_prompt: string
    new_strategy: string
    created_at: string
}
