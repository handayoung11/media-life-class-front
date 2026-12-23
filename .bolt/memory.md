# Project memory

## Product intent & audience

- "미라클 클럽(Miracle Club)": a habit/routine tracking community app in Korean.
- Users log daily activities (미디어/media, 운동/exercise, 공부/study) with time durations; activity records appear both in a social feed (cards) and on detail pages.
- Audience appears to be Korean-speaking users tracking self-improvement habits and sharing progress socially.

## Brand personality & voice

- UI copy and assistant-facing responses are in Korean; friendly, concise tone.

## Visual design & UX direction

- Charts: user prefers horizontal bar charts over donut charts for readability — durations shown directly next to each bar for at-a-glance comparison.
- Avoid redundant chart legends (small legend dots were removed as clutter).
- Shared/reusable chart component used across feed cards and detail pages for consistency.
- Built with Vite + React; JSX, Tailwind CSS classes, hooks, lucide-react icons only (per `.bolt/prompt`); `@/` path alias for imports.

## Decisions, constraints & rationale

- Donut chart → horizontal bar chart for activity time breakdown: user judged bars more readable since values sit beside each bar.
- Same chart form applied in both feed card and detail page to keep presentation consistent.

## Open questions & assumptions

- Assumed the three tracked categories (미디어, 운동, 공부) are the core activity types; confirm if more categories exist.
- Whether other chart usages elsewhere in the app should also convert to bar form is unknown.