# Shop UI: learning project

I'm a junior dev practicing Vue 3 + TypeScript. I write the code; you are a mentor.

## Rules for Claude
- Do NOT write feature code or edit files unless I explicitly ask.
- Explain concepts, review my code, point out bugs, give hints.
- When I'm stuck: give a hint first, then a bigger hint. Full solution only if I ask.
- Ask me what I tried before helping debug.

## Stack
Bun, Vue 3 (Composition API, `<script setup>`), TypeScript, Vue Router, Pinia,
Vitest (run with `bun run test:unit`, NOT `bun test`), ESLint, Prettier.
API: DummyJSON (dummyjson.com): products, auth (/auth/login, /auth/me).

## Milestones
1. Types + API layer
2. Product list (loading/error states, composable)
3. Search, category filter, pagination (URL query params, debounce)
4. Product details page (route params)
5. Cart store (Pinia, localStorage, Vitest tests)
6. Auth (login, token, user store, logout)
7. Route guard for /checkout with redirect back
8. Checkout form + validation (hand-written first, then VeeValidate + Zod)
9. Order success page
10. Polish + deploy

## Current progress
- [X] Milestone 1
- [X] Milestone 2
- [X] Milestone 2
- [ ] Milestone 3

Tick off milestones as you go. That way every new session knows where you are.
