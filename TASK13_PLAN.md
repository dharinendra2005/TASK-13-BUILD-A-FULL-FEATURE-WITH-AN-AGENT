# TASK 13 – BUILD A FULL FEATURE WITH AN AGENT

## Implementation Plan: PRODUCT SEARCH AND FILTERING WEB APPLICATION

---

### 1. Project Overview

The **Product Search and Filtering Web Application** is a responsive e-commerce product discovery interface built inside the `Task13_Agentic_Feature` workspace root using React.js, Vite, JavaScript, HTML5, and CSS3. It demonstrates a complete, end-to-end agent-assisted software engineering workflow: workspace analysis, structured planning, modular component development, live search/filter/sort state management, automated and interactive QA testing, code diff review, security verification, and repository preparation.

The application uses a clearly labeled local dataset of sample products across four core categories (`Electronics`, `Fashion`, `Accessories`, and `Home Appliances`) with zero external API dependencies.

---

### 2. Problem Statement

Online shoppers browsing multi-category catalogs often struggle to locate specific items quickly when product lists lack real-time search, multi-criteria filtering, price validation, and flexible sorting. Without clear feedback states (active filter summaries, empty-result guidance, and input error messages) or responsive layouts across desktop, tablet, and mobile screens, product discovery becomes frustrating and error-prone.

---

### 3. Project Objectives

1. Inspect and initialize the `Task13_Agentic_Feature` root workspace cleanly without nested project directories.
2. Build an intuitive, modern, responsive **Product Search and Filtering Web Application** using React.js and Vite.
3. Implement dynamic name-based product search, category filtering, validated minimum/maximum price range filtering, multi-option sorting, and a one-click **Clear All Filters** reset.
4. Provide polished UX states including result counts, active filter indicators, sample-data disclosure, empty-state recovery, and price-input validation feedback.
5. Verify every requirement through automated tests, live browser checks, and a production build (`npm run build`).
6. Document and review every code diff (`TASK13_DIFF_REVIEW.md`), AI usage (`TASK13_AI_USAGE.md`), final checklist (`TASK13_FINAL_REVIEW.md`), README (`README.md`), and LinkedIn summary (`TASK13_LINKEDIN_POST.md`).

---

### 4. Selected Feature

**Full-Featured Product Search, Multi-Facet Filtering, and Sorting System**, comprising:

- **Product Catalog Grid**: Responsive card layout displaying local SVG product artwork, product title, category badge, formatted price, and description.
- **Dynamic Search Bar**: Instant case-insensitive search by product name with a quick clear button.
- **Category Filter**: Single-select category pills/controls (`All`, `Electronics`, `Fashion`, `Accessories`, `Home Appliances`).
- **Validated Price Range Filter**: Minimum and maximum price numeric inputs with validation against negative numbers, non-numeric values, and inverted ranges (`min > max`).
- **Sorting Selector**:
  - Default (Featured Order)
  - Price: Low to High
  - Price: High to Low
  - Name: A to Z
  - Name: Z to A
- **Clear All Filters**: Single action button that resets search query, category selection, min price, max price, and sort order simultaneously.
- **Empty & Error States**: Clear messaging when price inputs are invalid or when no sample products match the active criteria, with a quick reset action.

---

### 5. Technology Stack

- **Frontend Framework**: React.js 19 (functional components, Hooks: `useState`, `useMemo`)
- **Build Tool & Dev Server**: Vite (fast HMR and optimized production bundling)
- **Language**: JavaScript (ES6+ modules)
- **Markup & Styling**: Semantic HTML5 and custom CSS3 (CSS Grid, Flexbox, CSS Custom Properties, responsive media queries)
- **Testing Tools**: Vitest + `@testing-library/react` + `@testing-library/jest-dom` + `jsdom` for component/integration verification, plus live browser UI verification
- **Version Control**: Git (`.gitignore` excluding `node_modules`, `dist`, `.env`)

---

### 6. Application Architecture

The application follows a unidirectional data flow managed at the top-level `App` component:

1. **Data Layer (`src/data/products.js`)**: Exports `CATEGORIES`, `SORT_OPTIONS`, and `SAMPLE_PRODUCTS` (12 curated sample products with `id`, `name`, `category`, `price`, `description`, `image`, and `imageAlt`).
2. **Pure Filtering/Validation Utilities (`src/utils/filterProducts.js`)**: Pure, testable functions for validating price bounds (`validatePriceRange`) and computing filtered/sorted results (`filterAndSortProducts`).
3. **State Management (`src/App.jsx`)**: Holds `searchQuery`, `selectedCategory`, `minPrice`, `maxPrice`, `sortBy`, and mobile filter drawer toggle state (`isMobileFiltersOpen`). Computes derived `priceValidation` and `filteredProducts` via `useMemo`.
4. **Presentation Components (`src/components/`)**: Receive state values and event callbacks via props; contain no duplicated filtering logic.

---

### 7. UI Design Plan

- **Visual Theme**: Clean editorial commerce aesthetic—warm alabaster background (`#f7f8fa`), crisp white cards (`#ffffff`), slate typography (`#0f172a` / `#475569`), and cobalt indigo primary accents (`#2563eb`) with subtle borders and elevation on hover.
- **Layout Structure**:
  - **Top Navigation Bar (`Navbar`)**: Brand mark, project title (`Product Search & Filtering`), visible "Sample Catalog Data" badge, and live product count summary.
  - **Discovery Controls Header (`SearchBar`)**: Full-width search input with search icon, clear-search button, and mobile filter toggle button.
  - **Two-Column Workspace (Desktop/Laptop)**:
    - Left sticky sidebar (`FilterPanel`, ~280px): Category selector buttons, Min/Max price inputs with validation alert, Sort dropdown, and **Clear All Filters** button.
    - Right main area (`ProductList`): Active filter summary bar + responsive CSS Grid (`repeat(auto-fill, minmax(250px, 1fr))`) of `ProductCard` items, or an illustrated empty state.
  - **Responsive Breakpoints**:
    - Desktop (`>= 1024px`): Persistent left filter sidebar + 3-column product grid.
    - Tablet (`768px - 1023px`): Compact sidebar or 2-column grid.
    - Mobile (`< 768px`): Collapsible filter panel toggle, stacked price inputs, and 1-column product cards.

---

### 8. Components Required

1. **`Navbar.jsx`**: Top header displaying the application title, task badge, sample-data notice, and total catalog count.
2. **`SearchBar.jsx`**: Controlled search input for product name queries with accessible label, placeholder, and instant clear button.
3. **`FilterPanel.jsx`**: Category filter controls, minimum/maximum price inputs with inline validation error messages, sort selector, and **Clear All Filters** button.
4. **`ProductCard.jsx`**: Individual product display card showing product image (with fallback/alt text), category badge, product name, formatted USD price, and short description.
5. **`ProductList.jsx`**: Renders the results header (count + active filter status), handles empty-state rendering with a reset CTA when zero products match, and maps `ProductCard` items into a responsive grid.

---

### 9. Files to be Created

- `TASK13_PLAN.md` – This implementation plan.
- `package.json` – Project manifest, React/Vite dependencies, dev/build/test scripts.
- `vite.config.js` – Vite and Vitest configuration.
- `index.html` – Root HTML5 document with title and root mount element.
- `.gitignore` – Excludes `node_modules`, `dist`, `.env`, `.env.*` (except `.env.example`), logs.
- `.env.example` – Documents that no external API keys are required for local sample mode.
- `public/images/*.svg` – 12 crisp local vector product illustrations so zero external image URLs can break.
- `src/main.jsx` – React entry point mounting `App`.
- `src/App.jsx` – Top-level application state, layout, and composition.
- `src/App.css` – Responsive layout, component styles, and accessible focus/hover states.
- `src/data/products.js` – Clearly labeled local sample product catalog and filter constants.
- `src/utils/filterProducts.js` – Pure validation, filtering, and sorting helper functions.
- `src/components/Navbar.jsx`
- `src/components/SearchBar.jsx`
- `src/components/FilterPanel.jsx`
- `src/components/ProductCard.jsx`
- `src/components/ProductList.jsx`
- `src/__tests__/App.test.jsx` – Automated test suite covering search, category, price validation/range, sorting, clear filters, and empty state.
- `TASK13_DIFF_REVIEW.md` – File-by-file code diff review.
- `TASK13_AI_USAGE.md` – Honest documentation of AI agent usage and human verification.
- `TASK13_FINAL_REVIEW.md` – Internship compliance checklist.
- `TASK13_LINKEDIN_POST.md` – Professional LinkedIn post draft.
- `README.md` – Complete project documentation.

---

### 10. Files to be Modified

Because the `Task13_Agentic_Feature` workspace started completely empty, all project files are newly created in the root directory. Any issues discovered during testing and diff review will be applied as tracked modifications to the created source files and documented in `TASK13_DIFF_REVIEW.md`.

---

### 11. Implementation Steps

1. Verify empty workspace root (`Task13_Agentic_Feature`) and toolchain (`node`, `npm`, `git`).
2. Create `TASK13_PLAN.md` before writing application code.
3. Initialize Git repository, `.gitignore`, `.env.example`, `package.json`, `vite.config.js`, and `index.html`, then install dependencies (`react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`).
4. Create local sample SVG assets in `public/images/` and sample catalog data in `src/data/products.js`.
5. Implement pure filter/validation logic in `src/utils/filterProducts.js`.
6. Implement UI components (`Navbar.jsx`, `SearchBar.jsx`, `FilterPanel.jsx`, `ProductCard.jsx`, `ProductList.jsx`), `App.jsx`, `App.css`, and `main.jsx`.
7. Write automated tests in `src/__tests__/App.test.jsx` and run `npm test`.
8. Launch the Vite dev/preview server, inspect the live application in a real browser across desktop and mobile viewports, and verify zero console errors or broken images.
9. Run `npm run build` to verify the production bundle.
10. Inspect `git status` and `git diff` / file diffs, fix any discovered issues, and document every file in `TASK13_DIFF_REVIEW.md`.
11. Complete `README.md`, `TASK13_AI_USAGE.md`, `TASK13_FINAL_REVIEW.md`, and `TASK13_LINKEDIN_POST.md`, then stage and commit cleanly for GitHub readiness.

---

### 12. Testing Strategy

1. **Automated Unit & Component Integration Tests (Vitest + React Testing Library)**:
   - Renders initial sample products.
   - Verifies dynamic search by product name (partial, case-insensitive) and no-results message.
   - Verifies category filtering (`Electronics`, `Fashion`, `Accessories`, `Home Appliances`, `All`).
   - Verifies minimum price, maximum price, combined min/max price, and validation warnings for negative numbers or `min > max`.
   - Verifies combined search + category + price + sort behavior.
   - Verifies all 4 sorting modes (`Price: Low to High`, `Price: High to Low`, `Name: A to Z`, `Name: Z to A`).
   - Verifies **Clear All Filters** resets all inputs and restores full catalog.
2. **Live Browser & Responsive Verification**:
   - Start local Vite server and interact with search, filters, sorting, and clear button in Chrome.
   - Verify desktop (`1280x800`) and mobile (`390x844`) responsive layouts.
   - Verify all product images load cleanly (`naturalWidth > 0`) and zero critical console errors occur.
3. **Production Build Verification**:
   - Execute `npm run build` and verify clean bundle generation in `dist/`.

---

### 13. Expected Results

- A fully functional, responsive **Product Search and Filtering Web Application** running cleanly on Vite + React.
- All 15 test cases verified without fabrication.
- Clean Git repository with `.gitignore` protecting `node_modules`, `dist`, and `.env` files.
- Complete set of internship deliverables (`TASK13_PLAN.md`, `TASK13_DIFF_REVIEW.md`, `TASK13_AI_USAGE.md`, `TASK13_FINAL_REVIEW.md`, `TASK13_LINKEDIN_POST.md`, `README.md`).

---

### 14. Potential Challenges

- **Input Edge Cases in Price Filters**: Users typing negative values, decimal values, empty strings, or setting `min > max`. Addressed via explicit `validatePriceRange` validation and non-crashing derived filtering.
- **Broken External Product Images**: External image URLs can rate-limit or fail to load. Addressed by creating dedicated local SVG product graphics in `public/images/` plus an `onError` image fallback handler.
- **Mobile Filter Usability**: Multi-control sidebars can crowd small screens. Addressed via a collapsible mobile filter drawer toggle and responsive CSS Grid breakpoints.
- **Windows / Git Environment**: Ensuring Git is initialized properly in the workspace root with clean `.gitignore` rules before committing.
