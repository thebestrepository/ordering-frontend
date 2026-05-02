# Ordering Frontend — Claude Code Rules

## Branching
- Create a feature branch for every new feature: `git checkout -b feature/<name>`
- Never commit directly to `main`

## Testing
- Write Vitest unit tests for every feature (components, hooks, services)
- Place tests alongside source files: `ComponentName.test.tsx` / `util.test.ts`
- Run tests after every implementation: `npm test`

## Workflow
1. Branch → implement → write tests → `npm test` (must pass) → commit → PR
