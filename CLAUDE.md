# Antigravity Context-Hygiene Protocol (GTA 6 FAN Page)

Follow these strict operating directives to eliminate context window saturation, prevent compaction pauses, and work continuously:

## 1. Output Truncation & Paging
- Never output more than 60 lines at once.
- Always pipe commands to `.scratch_log.txt`:
  `npm run build > .scratch_log.txt 2>&1; Get-Content .scratch_log.txt -Tail 25`
- Never cat entire files (>100 lines). Always use line ranges or grep.
- Use surgical diffs or targeted edits instead of printing entire files.

## 2. External State Over Chat Memory
- Read and update `TASK_STATE.md` in this directory to track completed steps and next actions.
- Keep conversation turns short, direct, and actionable.

## 3. Subagent Sandboxing
- Offload broad directory searches, multi-file inspection, and testing to subagents to keep parent context clean.
