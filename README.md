# The Daily Reflection Tree

A deterministic reflection agent built for the DT Fellowship Assignment. This tool guides employees through end-of-day reflections across three psychological axes without using any LLMs at runtime.

## Project Structure

```
/tree/
  reflection-tree.json    ← Part A: The deterministic tree data (30+ nodes)
  tree-diagram.md         ← Part A: Mermaid branching diagram
/agent/                   ← Part B: Runnable React runner
  src/App.tsx            ← Core state machine and logic
  src/index.css          ← Premium glassmorphic UI styles
/transcripts/             ← Part B: Sample run logs
  persona-1-transcript.md (The Victor)
  persona-2-transcript.md (The Victim)
write-up.md                ← Part A: Design rationale & psychology
README.md                  ← Project documentation
```

## How it Works

### 1. The Tree (Part A)
The tree is a fully deterministic state machine defined in `reflection-tree.json`. It covers:
- **Axis 1: Locus** (Victim vs Victor)
- **Axis 2: Orientation** (Contribution vs Entitlement)
- **Axis 3: Radius** (Self-Centrism vs Altrocentrism)

### 2. The Runner (Part B)
The web-based runner load the tree and tracks:
- **Signals**: Tallying pole results (e.g., +1 for internal agency).
- **Answers**: Storing text for interpolation.
- **Interpolation**: Dynamic text replacement (e.g., `{node_id.answer}`).
- **Logic**: Conditional branching based on accumulated signals.

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation
1. Navigate to the agent directory:
   ```bash
   cd agent
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Agent
1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open the provided local URL (typically `http://localhost:5173`) in your browser.

## Design Aesthetic
The agent features a **Stark Tech / Mission Control** aesthetic:
- Deep slate/zinc background.
- Glassmorphic panels with backdrop blurs.
- Subtle neon glowing orbs (CSS gradients).
- Smooth entry/exit animations via Framer Motion.
- Clean typography using the *Outfit* and *JetBrains Mono* fonts.

---
*Documentation for DT Fellowship Submission*
