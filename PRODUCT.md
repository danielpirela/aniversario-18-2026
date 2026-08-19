# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 18 + Vite + Framer Motion. Chosen by the user (explicitly asked for React). Single-page, static build, no backend. Deploy target not yet decided.

## Users

Primary (and only) user: **Andrea Valentina** — "Negrita" — Daniel's partner. She opens this as a first-anniversary gift, almost certainly on her phone (portrait). The secondary user is Daniel, who edits the content and shares the link.

## Product Purpose

A one-page romantic keepsake that celebrates Daniel and Andrea's first year together as a couple. Success = she feels the year, and the weight of their whole history, in a way a message or a physical card could not deliver. It is a gift, not a marketing page.

## Positioning

The story a generic anniversary template cannot tell: this is not a couple's first chapter — it's their *second bloom*. They dated at 14, were too young, it didn't work. As adults they reconnected and the chemistry was still there. The design must honor that a thing planted long ago, dormant for years, is now flourishing — including a shared dog, Toddy, as proof of real commitment.

## Operating Context

- Viewed on a personal device, likely mobile, shared privately via link.
- Photos are almost all vertical (9:16); the layout must treat portrait as the primary frame, not an exception.
- Read once, slowly, in a private emotional moment — not a task or a scan.

## Capabilities and Constraints

- Static single-page React app; all content lives in one editable data file (`src/data/content.js`).
- Photo slots ship as elegant placeholders until Daniel drops in real images (3-5 gallery photos + one per story moment).
- Content language: neutral romantic Spanish.

## Brand Commitments

- Her name on the page: **Andrea Valentina**. Nickname (intimate, optional accent): **Negrita**.
- Signature (the letter's author): **Daniel**.
- Anniversary date: **18 de agosto de 2025** → first year completed **18 de agosto de 2026**.

## Evidence on Hand

Real relationship facts confirmed by Daniel (the only source; no fabrication beyond these):
- Met years ago; briefly a couple at 14; it didn't work because they were too young.
- Reconnected as adults; chemistry always present; now happy together.
- **Three anchor moments** (chronological):
  1. **The reunion** — they met again at a female friend's birthday party; that's when they started dating.
  2. **Moving in together** — she moved in with Daniel.
  3. **Toddy** — they adopted a dog together; Daniel sees adopting a pet as a huge couple commitment, "practically like having a baby."
- Photos: to be supplied by Daniel (vertical 9:16). None on hand yet.

## Product Principles

1. **Their real story leads; no generic romance filler.** Every section earns its place from a confirmed fact.
2. **Second bloom, not first chapter.** The design carries the weight of a long history that finally flourished.
3. **Portrait-first.** Vertical photography is the native frame of this couple's memories.
4. **Intimate, not loud.** One reader, one quiet moment; craft lives in restraint and detail.
5. **Editable by Daniel.** Content stays in one place so he can finish and update it without touching code.

## Accessibility & Inclusion

Respect `prefers-reduced-motion`; keep text legible over any imagery; the emotional content must survive with motion disabled.
