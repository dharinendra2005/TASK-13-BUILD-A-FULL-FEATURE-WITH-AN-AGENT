# TASK 13 – CODE DIFF REVIEW (`TASK13_DIFF_REVIEW.md`)

**Project:** PRODUCT SEARCH AND FILTERING WEB APPLICATION  
**Review Method:** Full inspection via `git status --untracked-files=all`, `git add -N .`, `git diff --stat`, and file-by-file diff review of every configuration, source, test, and asset file.  
**Post-Review Verification:** All 9 Vitest + React Testing Library tests passed (`npm test`) and production bundle built cleanly (`npm run build`) after applying fixes.

---

### 1. `package.json`

1. **File name:** `package.json`
2. **Purpose of the file:** Defines project metadata, npm scripts (`dev`, `build`, `preview`, `test`), runtime dependencies (`react`, `react-dom`), and development/testing dependencies (`vite`, `@vitejs/plugin-react`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`).
3. **Changes made:** Created initial ESM package manifest (`"type": "module"`).
4. **Why the changes were necessary:** Initializes the React + Vite application and automated testing runner inside the root workspace.
5. **Important implementation details:** No unused libraries or third-party UI kits; minimal dependency footprint.
6. **Bugs or issues identified:** None.
7. **Corrections performed:** None needed.
8. **Final review result:** **APPROVED**

---

### 2. `vite.config.js`

1. **File name:** `vite.config.js`
2. **Purpose of the file:** Configures Vite React plugin and Vitest `jsdom` test environment.
3. **Changes made:** Created Vite + Vitest configuration pointing `setupFiles` to `./src/setupTests.js`.
4. **Why the changes were necessary:** Required to compile JSX via `@vitejs/plugin-react` and execute DOM-based component tests in Vitest.
5. **Important implementation details:** Uses `globals: true` and `environment: 'jsdom'`.
6. **Bugs or issues identified:** None.
7. **Corrections performed:** None needed.
8. **Final review result:** **APPROVED**

---

### 3. `index.html`

1. **File name:** `index.html`
2. **Purpose of the file:** HTML5 entry document mounting `#root` and loading `/src/main.jsx`.
3. **Changes made:** Created HTML5 document with responsive viewport meta tag, description meta tag, and project title.
4. **Why the changes were necessary:** Vite requires `index.html` at the project root as the application entry point.
5. **Important implementation details:** Clean semantic shell with zero inline scripts or external tracking tags.
6. **Bugs or issues identified:** None.
7. **Corrections performed:** None needed.
8. **Final review result:** **APPROVED**

---

### 4. `.gitignore` and `.env.example`

1. **File name:** `.gitignore`, `.env.example`
2. **Purpose of the files:** `.gitignore` prevents committing `node_modules/`, `dist/`, `.env`, and cache/log files; `.env.example` documents that no API keys are required.
3. **Changes made:** Created `.gitignore` with explicit `!.env.example` exception and `.env.example` documenting local sample mode.
4. **Why the changes were necessary:** Enforces repository hygiene and secret-protection requirements (Phase 9 and Phase 11).
5. **Important implementation details:** Checked `git status` to confirm `node_modules/` and `dist/` are excluded from tracking.
6. **Bugs or issues identified:** None.
7. **Corrections performed:** None needed.
8. **Final review result:** **APPROVED**

---

### 5. `public/images/*.svg` (12 Local Product Illustrations)

1. **File name:** `public/images/air-purifier.svg`, `denim-jacket.svg`, `desk-lamp.svg`, `espresso-maker.svg`, `knit-sweater.svg`, `leather-backpack.svg`, `mechanical-keyboard.svg`, `polarized-sunglasses.svg`, `rfid-wallet.svg`, `running-sneakers.svg`, `smart-watch.svg`, `wireless-headphones.svg`
2. **Purpose of the files:** Provide lightweight, local vector illustrations for all 12 sample products.
3. **Changes made:** Created 12 accessible SVG assets (`role="img"` and `aria-label`).
4. **Why the changes were necessary:** Avoids broken external image URLs, network failures, or third-party rate limits.
5. **Important implementation details:** Verified via HTTP GET requests against the Vite preview server (`http://127.0.0.1:4173/images/*.svg` all returned `200 OK`) and via filesystem assertions in `src/__tests__/App.test.jsx`.
6. **Bugs or issues identified:** None.
7. **Corrections performed:** None needed.
8. **Final review result:** **APPROVED**

---

### 6. `src/data/products.js`

1. **File name:** `src/data/products.js`
2. **Purpose of the file:** Stores the local sample product dataset (`SAMPLE_PRODUCTS`), `CATEGORIES`, `SORT_OPTIONS`, and `IS_SAMPLE_DATA = true`.
3. **Changes made:** Created 12 sample products evenly distributed across `Electronics`, `Fashion`, `Accessories`, and `Home Appliances` (3 per category), with prices ranging from `$38.50` to `$249.00`.
4. **Why the changes were necessary:** Supplies structured sample data without pretending an external API is connected.
5. **Important implementation details:** Every product includes `id`, `name`, `category`, `price`, `description`, `image`, and `imageAlt`.
6. **Bugs or issues identified:** None.
7. **Corrections performed:** None needed.
8. **Final review result:** **APPROVED**

---

### 7. `src/utils/filterProducts.js`

1. **File name:** `src/utils/filterProducts.js`
2. **Purpose of the file:** Pure helper module containing `formatPrice`, `validatePriceRange`, and `filterAndSortProducts`.
3. **Changes made:** Implemented currency formatting (`Intl.NumberFormat`), non-negative and `min <= max` validation, case-insensitive product name search, category matching, price range filtering, and shallow-copy sorting (`price-asc`, `price-desc`, `name-asc`, `name-desc`, `featured`).
4. **Why the changes were necessary:** Separates business logic from UI presentation, prevents array mutation during `.sort()`, and avoids duplicate filtering logic across components.
5. **Important implementation details:** Returns `{ items: [], validation }` cleanly when price inputs are invalid so UI components can display explicit error alerts without misleading partial matches.
6. **Bugs or issues identified:** None during review; edge cases (empty strings, whitespace, negative min/max, `min > max`, `0` price bounds) verified.
7. **Corrections performed:** None needed.
8. **Final review result:** **APPROVED**

---

### 8. `src/components/Navbar.jsx`

1. **File name:** `src/components/Navbar.jsx`
2. **Purpose of the file:** Renders the sticky application header with Task 13 label, project title, `Sample Data (Local)` badge, and total catalog item count.
3. **Changes made:** Created header component receiving `totalProducts` and `isSampleData`.
4. **Why the changes were necessary:** Provides clear navigation context and transparent sample-data disclosure.
5. **Important implementation details:** Semantic `<header>` landmark with `aria-label` on the count badge.
6. **Bugs or issues identified:** Contained an unused default `import React from 'react'` under the automatic JSX runtime.
7. **Corrections performed:** Removed unused `import React from 'react'`.
8. **Final review result:** **APPROVED (after fix)**

---

### 9. `src/components/SearchBar.jsx`

1. **File name:** `src/components/SearchBar.jsx`
2. **Purpose of the file:** Controlled product-name search input with dynamic `onChange`, clear button, and mobile filter toggle button.
3. **Changes made:** Created accessible `<label htmlFor="product-search-input">`, clear button (`Clear`), and mobile drawer toggle (`aria-expanded`, `aria-controls="filter-sidebar"`).
4. **Why the changes were necessary:** Delivers dynamic product-name searching and mobile filter access.
5. **Important implementation details:** Clear button appears conditionally when `searchQuery` is non-empty; active filter count badge updates dynamically.
6. **Bugs or issues identified:** Contained an unused default `import React from 'react'`.
7. **Corrections performed:** Removed unused `import React from 'react'`.
8. **Final review result:** **APPROVED (after fix)**

---

### 10. `src/components/FilterPanel.jsx`

1. **File name:** `src/components/FilterPanel.jsx`
2. **Purpose of the file:** Renders category filter buttons with item counts, minimum/maximum price inputs with validation alert, sort dropdown, and **Clear All Filters** button.
3. **Changes made:** Created sidebar `<aside id="filter-sidebar">` with `aria-pressed` category buttons, numeric price inputs (`min="0"`, `step="0.01"`), `role="alert"` error message, `<select>` sorter, and reset button.
4. **Why the changes were necessary:** Centralizes all filtering, sorting, validation feedback, and full-reset controls.
5. **Important implementation details:** No decorative or non-functional buttons; every control maps directly to live state in `App.jsx`.
6. **Bugs or issues identified:** Contained an unused default `import React from 'react'`.
7. **Corrections performed:** Removed unused `import React from 'react'`.
8. **Final review result:** **APPROVED (after fix)**

---

### 11. `src/components/ProductCard.jsx`

1. **File name:** `src/components/ProductCard.jsx`
2. **Purpose of the file:** Displays a single product card with image, fallback graphic on load error, category badge, formatted price, product name, and description.
3. **Changes made:** Created `<article className="product-card">` using `formatPrice` and `useState` for graceful `onError` image fallback.
4. **Why the changes were necessary:** Satisfies product display requirements cleanly without non-functional "Add to Cart" or fake action buttons.
5. **Important implementation details:** Uses `loading="lazy"` and explicit `alt` text.
6. **Bugs or issues identified:** Imported unused `React` default alongside `{ useState }`.
7. **Corrections performed:** Changed import to `import { useState } from 'react';`.
8. **Final review result:** **APPROVED (after fix)**

---

### 12. `src/components/ProductList.jsx`

1. **File name:** `src/components/ProductList.jsx`
2. **Purpose of the file:** Renders the live result count (`aria-live="polite"`), quick `Reset filters` link, validation error panel, `"No products found"` empty state, or responsive grid of `ProductCard`s.
3. **Changes made:** Created results container distinguishing invalid price input errors from zero-match filter states.
4. **Why the changes were necessary:** Gives immediate user feedback and an obvious recovery path (`Clear All Filters`) when zero products match.
5. **Important implementation details:** Accessible `role="status"` empty-state container.
6. **Bugs or issues identified:** Contained an unused default `import React from 'react'`.
7. **Corrections performed:** Removed unused `import React from 'react'`.
8. **Final review result:** **APPROVED (after fix)**

---

### 13. `src/App.jsx`, `src/main.jsx`, `src/setupTests.js`, and `src/App.css`

1. **File name:** `src/App.jsx`, `src/main.jsx`, `src/setupTests.js`, `src/App.css`
2. **Purpose of the files:** `App.jsx` manages search/filter/sort/mobile-drawer state; `main.jsx` mounts `App` inside `React.StrictMode`; `setupTests.js` configures `@testing-library/jest-dom`; `App.css` provides responsive desktop/laptop/tablet/mobile styling.
3. **Changes made:** Implemented unidirectional state flow with `useMemo` derived counts and filtered results, plus CSS Grid (`auto-fill, minmax(245px, 1fr)`) and media queries (`960px`, `768px`, `480px`).
4. **Why the changes were necessary:** Connects all components into a unified, responsive single-page application.
5. **Important implementation details:** `handleClearAllFilters` resets all 5 criteria (`searchQuery`, `selectedCategory`, `minPrice`, `maxPrice`, `sortBy`).
6. **Bugs or issues identified:**
   - `App.jsx` had an unused default `React` import alongside `{ useMemo, useState }`.
   - `App.css` lacked explicit `:focus-visible` outlines on interactive buttons and links.
7. **Corrections performed:**
   - Removed unused `React` default import in `App.jsx`.
   - Added `button:focus-visible, a:focus-visible` outline styling in `src/App.css`.
8. **Final review result:** **APPROVED (after fix)**

---

### 14. `src/__tests__/App.test.jsx`

1. **File name:** `src/__tests__/App.test.jsx`
2. **Purpose of the file:** Automated Vitest + React Testing Library integration test suite covering 9 test scenarios across rendering, asset existence, search, clear search, categories, price range & validation, combined filters, all 4 sort modes, Clear All Filters, and mobile drawer/breakpoint rules.
3. **Changes made:** Created comprehensive test suite exercising real user interactions via `@testing-library/user-event`.
4. **Why the changes were necessary:** Verifies all functional requirements deterministically after every edit.
5. **Important implementation details:** Verifies disk existence of every `SAMPLE_PRODUCTS` image path in `public/`.
6. **Bugs or issues identified:** Contained an unused default `import React from 'react'`.
7. **Corrections performed:** Removed unused `import React from 'react'`.
8. **Final review result:** **APPROVED (after fix)**
