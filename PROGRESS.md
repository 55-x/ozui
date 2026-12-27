# ozui registry progress

Use this checklist to resume work phase by phase. Component counts include the five existing items.

## Phase 0: foundations

- [x] Add `hooks/` and `ai/` registry paths and route files to their install locations.
- [x] Support `ozui add --all` and list/info support for every registry item type.
- [x] Add theme tokens and keyframes.
- [x] Rebuild Button on Base UI and complete the existing five components.
- [x] Restructure the playground around per-item demos, navigation, and theme switching.
- [x] Add unit and accessibility test tooling and `npm run test:e2e`.

## Phase 1: standalone components (17)

- [x] alert
- [x] aspect-ratio
- [x] avatar
- [x] breadcrumb
- [x] bubble
- [x] empty
- [x] kbd
- [x] label
- [x] marker
- [x] message
- [x] native-select
- [x] separator
- [x] skeleton
- [x] spinner
- [x] table
- [x] textarea
- [x] typography

## Phase 2: form controls and grouping (13)

- [x] checkbox
- [x] radio-group
- [x] switch
- [x] slider
- [x] toggle
- [x] toggle-group
- [x] progress
- [x] tabs
- [x] field
- [x] input-group
- [x] input-otp
- [x] button-group
- [x] item

## Phase 3: disclosure and overlays (16)

- [x] accordion
- [x] collapsible
- [x] popover
- [x] tooltip
- [x] hover-card
- [x] select
- [x] dropdown-menu
- [x] context-menu
- [x] menubar
- [x] navigation-menu
- [x] alert-dialog
- [x] sheet
- [x] drawer
- [x] toast
- [x] direction
- [x] scroll-area

## Phase 4: composites and library wrappers (15)

- [x] combobox
- [x] command
- [x] calendar
- [x] date-picker
- [x] data-table
- [x] pagination
- [x] carousel
- [x] chart
- [x] resizable
- [x] code-block
- [x] attachment
- [x] message-scroller
- [x] questionnaire
- [x] trace
- [x] sidebar (includes `use-mobile`)

## Phase 5: AI patterns (21)

- [x] ai-chain-of-thought
- [x] ai-plan
- [x] ai-queue
- [x] ai-reasoning
- [x] ai-sources
- [x] ai-stack-trace
- [x] ai-subagent
- [x] ai-task
- [x] ai-terminal
- [x] ai-test-results
- [x] ai-tool
- [x] ai-suggestion
- [x] ai-checkpoint
- [x] ai-confirmation
- [x] ai-context
- [x] ai-file-tree
- [x] ai-inline-citation
- [x] ai-prompt-input
- [x] ai-model-selector
- [x] ai-message
- [x] ai-chat

## Phase 6: final checks

- [x] Add every item to a fresh Next.js app and build it.
- [x] Check all playground demos in right-to-left mode with axe.
- [x] Align README, install docs, and skill with the implemented registry.

## Final verification

- `npm run typecheck` passed.
- `npm run build` passed.
- `npm test` passed (8 tests).
- `npm run test:a11y` passed (all 89 demos in RTL and the dialog keyboard flow).
- `npm run test:e2e` passed (fresh Vite and Next.js apps install all items, typecheck, and build).
