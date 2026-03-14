database-schema.md# Database Schema

## Table: agents
id (uuid)
name (text)
created_at (timestamp)

---

## Table: runs
id (uuid)
agent_id (uuid)
task (text)
status (text)
score_before (float)
score_after (float)
created_at (timestamp)

---

## Table: traces
id (uuid)
run_id (uuid)
step_index (int)
thought (text)
action (text)
observation (text)
timestamp (timestamp)

---

## Table: evaluations
id (uuid)
run_id (uuid)
score (float)
feedback (text)
created_at (timestamp)

---

## Table: improvements
id (uuid)
run_id (uuid)
improvement_prompt (text)
new_strategy (text)
created_at (timestamp)