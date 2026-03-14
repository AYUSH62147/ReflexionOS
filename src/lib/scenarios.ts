export interface Scenario {
    id: string
    title: string
    description: string
    domain: string
    task: string
    difficulty: 'Easy' | 'Medium' | 'Hard'
    expectedDelta: number // Expected improvement %
    icon: string
    color: string
    failureMode: string
    recoveryStrategy: string
}

export const SCENARIOS: Scenario[] = [
    {
        id: 'finance-q3',
        title: 'Q3 Revenue Analysis',
        description: 'Parse mixed-type CSV sales data, handle currency formatting, and compute accurate quarterly totals.',
        domain: 'Finance',
        task: 'Calculate Q3 total revenue from sales data with mixed currency formats',
        difficulty: 'Medium',
        expectedDelta: 58,
        icon: '💹',
        color: '#22c55e',
        failureMode: 'Data type mismatch — amounts stored as strings with currency symbols',
        recoveryStrategy: 'Implement robust data sanitization layer before summation',
    },
    {
        id: 'medical-triage',
        title: 'Medical Triage Classification',
        description: 'Classify patient symptoms into priority levels (P1–P4) using structured symptom data.',
        domain: 'Healthcare',
        task: 'Classify 50 incoming patient cases into emergency priority levels',
        difficulty: 'Hard',
        expectedDelta: 71,
        icon: '🏥',
        color: '#ef4444',
        failureMode: 'Over-classification of P3 cases as P1 due to keyword matching without context',
        recoveryStrategy: 'Add contextual scoring with multi-symptom correlation weighting',
    },
    {
        id: 'code-review',
        title: 'Automated Code Review',
        description: 'Analyze a Python codebase for bugs, security vulnerabilities, and performance issues.',
        domain: 'Engineering',
        task: 'Review auth module for security vulnerabilities and generate a report',
        difficulty: 'Hard',
        expectedDelta: 64,
        icon: '🔍',
        color: '#6366f1',
        failureMode: 'Missed SQL injection vector in raw query concatenation',
        recoveryStrategy: 'Add AST-level analysis for taint tracking of user inputs',
    },
    {
        id: 'customer-support',
        title: 'Customer Support Resolution',
        description: 'Resolve incoming support tickets by querying a knowledge base and formulating accurate responses.',
        domain: 'Support',
        task: 'Resolve 30 customer tickets related to billing and account management',
        difficulty: 'Easy',
        expectedDelta: 45,
        icon: '🎧',
        color: '#f59e0b',
        failureMode: 'Hallucinating refund policies not present in the knowledge base',
        recoveryStrategy: 'Strict RAG with retrieved-document citation before response generation',
    },
    {
        id: 'research-summary',
        title: 'Research Paper Summarization',
        description: 'Summarize 10 scientific papers into an executive brief with key findings and citations.',
        domain: 'Research',
        task: 'Summarize ML papers from Arxiv into a structured technical brief',
        difficulty: 'Medium',
        expectedDelta: 38,
        icon: '📄',
        color: '#a855f7',
        failureMode: 'Loss of nuance — key limitations of methods not captured in summaries',
        recoveryStrategy: 'Add structured extraction template: Results, Limitations, Future Work',
    },
    {
        id: 'security-audit',
        title: 'Infrastructure Security Audit',
        description: 'Audit cloud infrastructure configs for misconfigurations and compliance violations.',
        domain: 'Security',
        task: 'Audit AWS IAM policies and S3 bucket permissions for compliance violations',
        difficulty: 'Hard',
        expectedDelta: 82,
        icon: '🛡️',
        color: '#06b6d4',
        failureMode: 'Missing wildcard IAM policy detection — overpermissive roles not flagged',
        recoveryStrategy: 'Policy simulation engine: test each action against least-privilege baseline',
    },
]
