import { Trace } from '@/types'
import { v4 as uuidv4 } from 'uuid'
import { useDemoStore } from '@/lib/demoStore'

// Mock sleep function for realism
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export class AgentService {
    static async runMockLoop(
        runId: string,
        onTrace: (trace: Trace) => void,
        isRefined = false
    ) {
        const isDemoMode = useDemoStore.getState().isDemoMode
        const delay = isDemoMode ? 500 : 1500 // Faster in demo mode

        const steps = isRefined ? this.getImprovedSteps() : this.getInitialSteps()

        for (let i = 0; i < steps.length; i++) {
            const step = steps[i]
            await sleep(delay) // Simulate processing time

            const trace: Trace = {
                id: uuidv4(),
                run_id: runId,
                step_index: i,
                thought: step.thought,
                action: step.action,
                observation: step.observation,
                type: step.type as 'reasoning' | 'action' | 'observation' | 'error' | 'improvement',
                timestamp: new Date().toISOString()
            }

            onTrace(trace)
        }

        return isRefined ? 0.92 : 0.34 // Return final score
    }

    private static getInitialSteps() {
        return [
            {
                thought: "I need to calculate the total revenue for Q3 based on the provided CSV data.",
                action: "read_file('data/q3_sales.csv')",
                observation: "File read successfully. Found 1,200 rows.",
                type: "reasoning"
            },
            {
                thought: "I will sum the 'amount' column, ignoring rows with 'status' set to 'cancelled'.",
                action: "calculate_sum(filtered_rows)",
                observation: "Calculation error: Cannot sum types 'string' and 'number' at row 452.",
                type: "error"
            },
            {
                thought: "Ah, it seems some amounts are formatted as strings. I'll try to convert them to numbers but I might miss some edge cases.",
                action: "parseFloat(row.amount)",
                observation: "Converted 1,180 rows. 20 rows failed conversion due to currency symbols.",
                type: "observation"
            },
            {
                thought: "I'll just ignore the failed rows and provide the sum of the rest. This might lead to inaccuracy.",
                action: "return sum",
                observation: "Total revenue calculated: $450,200 (20 rows ignored).",
                type: "observation"
            }
        ]
    }

    private static getImprovedSteps() {
        return [
            {
                thought: "I need to calculate the total revenue for Q3. Last time I had issues with data types and currency symbols. I'll pre-sanitize the 'amount' column.",
                action: "read_file_and_sanitize('data/q3_sales.csv')",
                observation: "File read. Sanitization applied: stripped '$' and ',' from 1,200 rows.",
                type: "improvement"
            },
            {
                thought: "Now that the data is clean, I'll perform the sum on all valid rows.",
                action: "calculate_sum(all_rows)",
                observation: "Calculation successful for all 1,200 rows.",
                type: "reasoning"
            },
            {
                thought: "Verification: Sum matches the projected total from the finance department.",
                action: "return final_sum",
                observation: "Total revenue calculated: $485,600 (100% data coverage).",
                type: "improvement"
            }
        ]
    }
}
