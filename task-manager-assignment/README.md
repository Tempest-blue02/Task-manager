# Vibe Coding vs AI Pair Programming — Challenge #4

## Task Manager App

This repository contains two builds of the same task manager:

- `/vibe-version` — built using a vibe coding workflow
- `/pair-version` — built using an AI pair programming workflow

### Required features

- Add a task with a title
- Mark a task as complete
- Filter tasks by All / Active / Completed
- Clean, usable UI

## Live Deployments

- Vibe version: **PASTE YOUR VIBE DEPLOYMENT URL HERE**
- Pair version: **PASTE YOUR PAIR DEPLOYMENT URL HERE**

## Comparison Table

> Replace the bracketed evidence with your actual measured observations after testing both builds.

| Dimension | Vibe Version | Pair Version | Verdict |
|---|---|---|---|
| Speed | [Record actual time from first prompt to working app] | [Record actual build time] | [Which was faster?] |
| Control | [Record specific decisions the tool made] | [Record decisions you made while accepting/rejecting suggestions] | [Which gave more control?] |
| Code Quality | [Record actual file count, component structure and any duplication] | [Record actual file count, component structure and quality observations] | [Which was cleaner?] |
| Explainability | [Record one generated section you had to study] | [Record how easily you could explain your code] | [Which was easier to explain?] |
| Editability | [Time one real change took] | [Time the same real change took] | [Which was easier to modify?] |

## Evidence Notes

### Vibe build
- Tool used: [Lovable / v0 / Google AI Studio Build]
- Start time: [actual time]
- Working-app time: [actual time]
- Files generated: [actual count]
- Specific behaviour observed: [actual observation]

### Pair build
- Tool used: [Cursor / GitHub Copilot]
- Start time: [actual time]
- Working-app time: [actual time]
- Suggestions accepted: [actual count]
- Suggestions rejected/modified: [actual count]
- Specific behaviour observed: [actual observation]

## When I Would Use Each Tool

**Vibe coding tool for:** [scenario] — because [specific evidence from my build].

**AI pair programming for:** [scenario] — because [specific evidence from my build].

## Local Setup

Run either version separately:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Git

```bash
git init
git add .
git commit -m "Add vibe and pair task manager builds"
git branch -M main
git remote add origin YOUR_PUBLIC_REPOSITORY_URL
git push -u origin main
```

## Pull Request Description

### Tools
- Vibe tool: [tool]
- Pair tool: [tool]

### Live URLs
- Vibe: [URL]
- Pair: [URL]

### Key observation
[One specific evidence-based observation from the comparison.]

## Video Checklist

The required 2–3 minute recording should show:

1. Both live applications running.
2. Adding a task.
3. Marking a task complete.
4. Filtering All / Active / Completed.
5. At least two specific differences observed during development.
6. Which approach you would choose for different scenarios and why.
