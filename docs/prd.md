# Product Requirements Document — ReflexionOS

---

## Feature 1 — Agent Runner
User inputs a task.
System runs agent loop.
Trace events streamed to UI.

Acceptance:
- trace timeline visible
- graph nodes created live

---

## Feature 2 — Trace Visualization
Each reasoning step logged.
Displayed as timeline + node graph.

Acceptance:
- replay slider
- node color state
- expandable trace cards

---

## Feature 3 — Evaluation Engine
After run:
- evaluator scores output
- generates feedback

Acceptance:
- score visible
- explanation text visible

---

## Feature 4 — Reflection Engine
System generates improvement prompt.

Acceptance:
- improvement node appears
- new strategy displayed

---

## Feature 5 — Re-run With Improvement
Agent re-executes task with updated context.

Acceptance:
- new trace created
- improved score displayed
- before/after comparison chart

---

## Feature 6 — Dashboard
Overview of:
- runs
- success rate
- average improvement
- cost estimate

Acceptance:
- simple analytics cards
- sparkline improvement chart

---

## Feature 7 — Demo Mode
Pre-recorded runs for reliable demo.

Acceptance:
- toggle demo mode
- deterministic playback