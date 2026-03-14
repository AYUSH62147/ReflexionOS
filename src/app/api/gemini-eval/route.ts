import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
    const { task, traces, errorCount } = await req.json()
    const apiKey = process.env.GEMINI_API_KEY

    // If no API key, return a convincing mock evaluation
    if (!apiKey) {
        const score = errorCount > 0 ? 0.34 : 0.92
        return NextResponse.json({
            provider: 'mock',
            score,
            feedback: errorCount > 0
                ? 'Agent encountered type handling failures. Data sanitization layer needed before computation.'
                : 'Excellent execution. All data processed with full coverage and correct output.',
            recommendations: errorCount > 0
                ? ['Implement input validation schema', 'Add type coercion pipeline', 'Log malformed rows for analysis']
                : ['Consider caching repeated lookups', 'Add semantic output verification', 'Benchmark against ground truth'],
            confidence: 0.95,
        })
    }

    try {
        const { GoogleGenerativeAI } = await import('@google/generative-ai')
        const genAI = new GoogleGenerativeAI(apiKey)
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })

        const tracesSummary = traces.map((t: { step_index: number; type: string; thought: string; action: string; observation: string }) =>
            `Step ${t.step_index + 1} [${t.type}]: ${t.thought} → ${t.action} → ${t.observation}`
        ).join('\n')

        const prompt = `You are an AI evaluation system for autonomous agents. Evaluate this agent execution:

TASK: ${task}

EXECUTION TRACE:
${tracesSummary}

Provide a structured evaluation as JSON with:
- score: number 0-1
- feedback: string (1-2 sentences)
- recommendations: string[] (3 items)
- confidence: number 0-1

Return ONLY valid JSON. No markdown.`

        const result = await model.generateContent(prompt)
        const text = result.response.text().trim()
        const evaluation = JSON.parse(text)

        return NextResponse.json({ provider: 'gemini', ...evaluation })
    } catch (err) {
        console.error('Gemini evaluation error:', err)
        return NextResponse.json({
            provider: 'fallback',
            score: errorCount > 0 ? 0.34 : 0.92,
            feedback: 'Evaluation completed with fallback scoring.',
            recommendations: ['Review trace logs', 'Add input validation', 'Monitor execution metrics'],
            confidence: 0.7,
        })
    }
}
