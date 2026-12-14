# TASK 13 – AI USAGE DOCUMENTATION (`TASK13_AI_USAGE.md`)

**Project:** PRODUCT SEARCH AND FILTERING WEB APPLICATION  
**Task:** TASK 13 – BUILD A FULL FEATURE WITH AN AGENT

---

### 1. Why an AI Coding Agent Was Used

An AI coding agent was used to accelerate end-to-end full-stack/frontend feature delivery under a structured engineering workflow: workspace analysis, formal upfront planning, modular React component authoring, local SVG asset creation, automated testing, diff auditing, and documentation.

---

### 2. Which AI Agent Was Used

- **Tool:** Antigravity Agent inside VS Code (powered by Gemini 4 Hydrogen).

---

### 3. How the Implementation Plan Was Prepared

Before any source code or `package.json` was written, the workspace (`Task13_Agentic_Feature`) was inspected and confirmed empty. A 14-section architectural and execution blueprint was drafted in `TASK13_PLAN.md` defining the problem statement, state architecture, component breakdown, responsive breakpoints, testing strategy, and potential challenges.

---

### 4. How the Application Was Developed

Following `TASK13_PLAN.md`:
1. Git, `.gitignore`, `.env.example`, `package.json`, `vite.config.js`, and `index.html` were created in the workspace root (`Task13_Agentic_Feature`) and dependencies installed via `npm install`.
2. Twelve local SVG product graphics were generated in `public/images/` to prevent external image link failures.
3. Sample catalog data (`src/data/products.js`) and pure filtering/validation/sorting utilities (`src/utils/filterProducts.js`) were implemented.
4. Modular UI components (`Navbar.jsx`, `SearchBar.jsx`, `FilterPanel.jsx`, `ProductCard.jsx`, `ProductList.jsx`), `App.jsx`, and responsive `App.css` were built and wired together.
5. Automated tests (`src/__tests__/App.test.jsx`) were authored and run via Vitest + React Testing Library.

---

### 5. Which Code Sections Were AI-Assisted

All initial scaffolding, SVG illustrations, utility logic (`filterProducts.js`), React components (`src/components/*`, `src/App.jsx`), CSS layout (`src/App.css`), Vitest tests (`src/__tests__/App.test.jsx`), and documentation drafts were AI-assisted inside the workspace.

---

### 6. How Every Code Diff Was Reviewed

Using `git status --untracked-files=all`, `git add -N .`, and `git diff`, every created file was inspected line by line against a senior code-review checklist (syntax, state logic, duplicate logic, unused imports, broken paths, security/secrets, non-functional UI controls, and accessibility). Findings are recorded in `TASK13_DIFF_REVIEW.md`.

---

### 7. What Errors Were Identified

1. **Unused `React` default imports:** Seven JSX/test files (`Navbar.jsx`, `SearchBar.jsx`, `FilterPanel.jsx`, `ProductCard.jsx`, `ProductList.jsx`, `App.jsx`, `App.test.jsx`) included `import React from 'react'` even though `@vitejs/plugin-react` uses the automatic JSX runtime.
2. **Missing explicit button keyboard focus styling:** `src/App.css` styled `:focus` on inputs and `<select>`, but did not define explicit `:focus-visible` focus rings for buttons and links.
3. **Live Chrome DevTools connection failure:** Attempting live browser QA via the browser subagent failed because `DevToolsActivePort` was absent (Chrome remote debugging was not enabled on the host machine).

---

### 8. What Corrections Were Made

1. Removed unused `React` default imports across all 7 affected files.
2. Added `button:focus-visible, a:focus-visible` focus ring rules to `src/App.css`.
3. Re-ran `npm test` (9/9 passing) and `npm run build` (`vite build` succeeded) after edits.
4. Supplemented live Chrome checks by verifying HTTP `200` responses for `index.html` and all 12 `/images/*.svg` files against the running `vite preview` server (`http://127.0.0.1:4173`), and explicitly recorded the Chrome DevTools limitation instead of fabricating browser QA results.

---

### 9. What I Learned from AI-Assisted Development

- Requiring an explicit plan (`TASK13_PLAN.md`) before code generation enforces clean separation between pure filtering utilities and React UI components.
- AI-generated React files frequently include redundant boilerplate (such as unused `React` imports) that must be caught through real `git diff` review.
- Honest verification—distinguishing what was actually executed (`vitest run`, `vite build`, HTTP asset checks) from what could not run (live Chrome DevTools)—is essential for trustworthy engineering.

---

### 10. What I Personally Verified

- Confirmed workspace root cleanliness (`Task13_Agentic_Feature` contains no nested project folder and no secrets).
- Verified `.gitignore` excludes `node_modules/`, `dist/`, and `.env`.
- Verified `npm test` executed and passed all 9 automated tests after the final code edit.
- Verified `npm run build` produced the production bundle in `dist/` cleanly.
- Verified HTTP `200` delivery of `/` and all 12 product SVG assets via `vite preview`.
