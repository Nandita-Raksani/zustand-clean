
# Zustand Wizard — Clean Architecture

Clean separation with simple `@` imports via Vite+TS aliases.

- **domain/** → step order/labels and pure `pruneAfter`
- **types/** → shared types
- **store/** → Zustand store: navigation vs. edit, persistence
- **hooks/** → `useWizard()` for the UI
- **ui/** → dumb components/pages
- **vite.config.ts & tsconfig.json** → alias config

## Behavior
- Back/GoTo: no pruning
- Edit step N: prune N+1..15 **only when value changed**
- Save at the end (simulated)

## Run
```bash
npm install
npm run dev
```
