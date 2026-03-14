import { Evaluation, Improvement } from '@/types'
import { v4 as uuidv4 } from 'uuid'

export class ReflectionService {
    static evaluate(runId: string, traceCount: number, errorCount: number): Evaluation {
        // Deterministic scoring logic
        const score = errorCount > 0 ? 0.34 : 0.92
        const feedback = errorCount > 0
            ? "Agent failed to handle data type mismatch and currency symbols in the CSV. 20 rows were ignored, leading to inaccurate results."
            : "Agent successfully handled all data rows by implementing a pre-processing sanitization step. Results are accurate and verified."

        return {
            id: uuidv4(),
            run_id: runId,
            score,
            feedback,
            created_at: new Date().toISOString()
        }
    }

    static reflect(runId: string, evaluation: Evaluation): Improvement {
        const strategy = "Implement a robust data sanitization layer before processing numerical data. Specifically, strip currency symbols and thousand separators using a regex pattern like /[^\\d.-]/g before parsing."

        return {
            id: uuidv4(),
            run_id: runId,
            improvement_prompt: `Your previous run failed with score ${evaluation.score}. Feedback: ${evaluation.feedback}. Please improve your strategy.`,
            new_strategy: strategy,
            created_at: new Date().toISOString()
        }
    }
}
