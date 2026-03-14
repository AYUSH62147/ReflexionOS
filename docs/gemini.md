# Gemini Project Context — ReflexionOS

## Project Overview
ReflexionOS is an observability and evaluation platform for autonomous AI agents that visualizes reasoning traces, detects failures, generates improvement prompts, and demonstrates measurable agent self-improvement.

---

## Core Engineering Philosophy
- Prioritize demo reliability over feature completeness
- Prefer deterministic outputs
- Build modular agent loop architecture
- Avoid overengineering abstractions
- Favor clarity in trace visualization

---

## Frontend Rules
- Use Next.js App Router
- Tailwind for styling
- ReactFlow for graph visualization
- Timeline replay always visible
- Color semantics:
  - Red → failure
  - Green → success
  - Purple → improvement

---

## Backend Rules
- Agent loop must be pure and testable
- Logging middleware for every run
- Evaluation scoring deterministic
- Improvement generator isolated module

---

## Agent Loop Specification
1. Run agent task
2. Capture reasoning trace
3. Evaluate result
4. Generate reflection prompt
5. Re-run with improvement
6. Compare metrics

---

## Hackathon Constraints
- No authentication required
- Use mock data if APIs unstable
- Pre-record demo runs allowed
- Avoid long-running async processes

---

## Code Style
- TypeScript strict mode
- Functional components only
- Keep files < 250 lines
- Prefer composition over inheritance

---

## UI/UX Principles
- Trace visibility is priority
- Timeline replay mandatory
- Before/after improvement comparison required
- Node graph must show reasoning transitions

---

## Demo Mode Requirements
- Deterministic trace playback
- Toggle between live and demo
- Pre-seeded runs stored in database

---

## Goal for Gemini
When generating code:
- follow PRD strictly
- preserve modular architecture
- prioritize observability features first
- scaffold before optimizing