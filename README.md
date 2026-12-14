# PRODUCT SEARCH AND FILTERING WEB APPLICATION

**Internship Task:** TASK 13 – BUILD A FULL FEATURE WITH AN AGENT (Level 2 – 25 Points)

---

## 1. Project Title

**PRODUCT SEARCH AND FILTERING WEB APPLICATION**

---

## 2. Project Description

A responsive, accessible React.js and Vite web application that enables users to browse, search, filter, and sort a curated catalog of sample retail products. The application clearly identifies its dataset as local static sample data (`SAMPLE_PRODUCTS` with local SVG illustrations in `public/images/`) and requires no external API keys or backend services.

---

## 3. Problem Statement

E-commerce product listings become hard to navigate when users cannot combine keyword search, category selection, price bounds, and sorting in real time. Missing validation on price ranges (such as negative values or minimum prices exceeding maximum prices), unclear empty states, or unadapted mobile filter layouts degrade user experience across devices.

---

## 4. Project Objectives

- Build a complete, working **Product Search and Filtering Web Application** inside the `Task13_Agentic_Feature` root directory.
- Provide instant product-name search, multi-category filtering, validated minimum/maximum price filtering, multi-option sorting, and a one-click **Clear All Filters** reset.
- Deliver a responsive UI supporting desktop, laptop, tablet, and mobile viewports.
- Follow an engineering workflow with upfront planning (`TASK13_PLAN.md`), automated testing, production bundling, code diff review (`TASK13_DIFF_REVIEW.md`), and honest AI documentation (`TASK13_AI_USAGE.md`).

---

## 5. Features Implemented

- **Product Display (`ProductCard` & `ProductList`)**: Displays 12 sample products with local SVG artwork, category badge, USD price, product name, description, and image load fallback.
- **Dynamic Search (`SearchBar`)**: Case-insensitive, real-time filtering by product name with a quick `Clear` button and `"No products found"` empty state.
- **Category Filter (`FilterPanel`)**: Interactive filter buttons (`All`, `Electronics`, `Fashion`, `Accessories`, `Home Appliances`) showing item counts per category.
- **Validated Price Range Filter (`FilterPanel` & `filterProducts.js`)**: Minimum and maximum price inputs with inline `role="alert"` validation for negative numbers or `min > max`.
- **Sorting (`FilterPanel` & `filterProducts.js`)**:
  - Featured (Default)
  - Price: Low to High
  - Price: High to Low
  - Name: A to Z
  - Name: Z to A
- **Clear All Filters**: Resets search query, category filter, minimum price, maximum price, and sort selection in one click.
- **Responsive Design (`App.css`)**: Sticky desktop sidebar layout transitioning into a toggleable filter drawer on screens `<= 768px` and single-column cards on `<= 480px`.
- **Transparent Local Sample Data**: Explicitly badged `"Sample Data (Local)"` in the navbar and footer; zero external APIs or fake functional buttons.

---

## 6. Technologies Used

- **React.js** (`^19.0.0`)
- **Vite** (`^7.3.8`) and `@vitejs/plugin-react`
- **JavaScript (ES6+)**
- **HTML5 & CSS3** (CSS Grid, Flexbox, CSS Custom Properties, Media Queries)
- **Vitest** (`^3.2.7`), **React Testing Library** (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`), and **jsdom**

---

## 7. Project Folder Structure

```text
Task13_Agentic_Feature/
├── public/
│   └── images/                 # 12 local SVG product illustrations
├── src/
│   ├── __tests__/
│   │   └── App.test.jsx        # Automated integration & UI test suite
│   ├── components/
│   │   ├── FilterPanel.jsx     # Category, min/max price, sort, and clear controls
│   │   ├── Navbar.jsx          # Header with Task 13 title and sample-data badge
│   │   ├── ProductCard.jsx     # Product card with image fallback
│   │   ├── ProductList.jsx     # Results count, empty/error states, and grid
│   │   └── SearchBar.jsx       # Dynamic search input and mobile filter toggle
│   ├── data/
│   │   └── products.js         # Local sample products, categories, sort options
│   ├── utils/
│   │   └── filterProducts.js   # Price validation, filtering, sorting, formatting
│   ├── App.css                 # Responsive styles and focus-visible rules
│   ├── App.jsx                 # Top-level state and component composition
│   ├── main.jsx                # React root mount
│   └── setupTests.js           # Jest-DOM test setup
├── .env.example                # Documents zero API key requirement
├── .gitignore                  # Excludes node_modules, dist, .env
├── index.html                  # HTML5 entry point
├── package.json                # Dependencies and npm scripts
├── vite.config.js              # Vite & Vitest configuration
├── TASK13_PLAN.md              # Upfront implementation plan
├── TASK13_DIFF_REVIEW.md       # File-by-file Git diff review
├── TASK13_AI_USAGE.md          # AI agent usage and verification log
├── TASK13_FINAL_REVIEW.md      # Internship checklist
├── TASK13_LINKEDIN_POST.md     # LinkedIn summary post
└── README.md                   # Project documentation
```

---

## 8. Installation Instructions

1. Ensure **Node.js** (v18+ recommended; verified on `v26.13.0`) and **npm** (`11.20.0`) are installed.
2. Open a terminal in the `Task13_Agentic_Feature` root directory.
3. Install dependencies:

```bash
npm install
```

### API Keys and Security Note

- This application uses **local static sample data** (`src/data/products.js`) and local SVG images (`public/images/`).
- **No external API keys, tokens, or `.env` secrets are required.**
- `.gitignore` explicitly excludes `.env`, `.env.local`, `.env.*.local`, `node_modules/`, and `dist/`. See `.env.example` for reference.

---

## 9. How to Run the Application

- **Start the development server:**

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

- **Run the automated test suite:**

```bash
npm test
```

- **Create and preview the production build:**

```bash
npm run build
npm run preview
```

---

## 10. How to Use Search

1. Type any product keyword (e.g., `Headphones`, `Espresso`, `Denim`) into the search bar at the top of the catalog.
2. The product grid updates immediately with matching items (case-insensitive substring match on product names).
3. Click **Clear** inside the search box to reset only the search query, or see the `"No products found"` message if no item matches.

---

## 11. How to Use Category Filters

1. In the **Filters & Sort** sidebar (or tap **Filters & Sort** on mobile), click any category button: `All`, `Electronics`, `Fashion`, `Accessories`, or `Home Appliances`.
2. Each button displays its item count and highlights the active selection.
3. Click `All` to restore all categories.

---

## 12. How to Use Price Filters

1. Enter a numeric lower bound in **Min Price ($)** and/or an upper bound in **Max Price ($)**.
2. Only products within the inclusive range (`min <= price <= max`) remain visible.
3. If a negative number is entered or `Min Price` exceeds `Max Price`, an inline validation alert appears and results pause until corrected or reset.

---

## 13. How to Use Sorting

1. Open the **Sort By** dropdown inside the **Filters & Sort** panel.
2. Select `Featured (Default)`, `Price: Low to High`, `Price: High to Low`, `Name: A to Z`, or `Name: Z to A`.
3. Sorting composes seamlessly with active search, category, and price filters.
4. Click **Clear All Filters** at any time to reset search, category, min/max price, and sorting together.

---

## 14. Screenshots

No live browser screenshots were captured during this session because Chrome remote debugging (`DevToolsActivePort`) was unavailable in the local environment. To inspect the rendered UI visually, run `npm run dev` and open the local Vite URL in any desktop or mobile browser.

---

## 15. Testing Results

- **Automated Test Suite (`npm test` / `vitest run`):** **9 / 9 tests passed** in `src/__tests__/App.test.jsx` after final code-review edits:
  - Initial display of all 12 sample products and `"Sample Data (Local)"` badge
  - Disk verification of all 12 local SVG image paths and `alt` attributes
  - Dynamic product-name search, search `Clear` button, and `"No products found"` empty state
  - Category filtering across `Electronics`, `Fashion`, `Accessories`, `Home Appliances`, and `All`
  - Min/Max price filtering and validation errors (negative min, negative max, `min > max`)
  - Combined search + category + price filtering
  - All 4 sort orders (`price-asc`, `price-desc`, `name-asc`, `name-desc`)
  - Full **Clear All Filters** reset
  - Mobile filter drawer toggle (`aria-expanded` / `.is-open`) and responsive CSS breakpoint checks (`960px`, `768px`, `480px`)
- **Vite Preview HTTP Asset Check (`http://127.0.0.1:4173`):** Verified `GET /` and all 12 `/images/*.svg` assets returned HTTP `200`.
- **Production Build (`npm run build`):** Succeeded cleanly (`dist/index.html`, CSS, and JS bundles generated in `1.28s`).
- **Live Chrome DevTools Inspection:** Could not be executed because Chrome remote debugging (`DevToolsActivePort`) was not active on the host machine; documented transparently without fabricating results.

---

## 16. What I Learned

- Structuring React state around pure, unit-testable utility functions (`validatePriceRange`, `filterAndSortProducts`) keeps components clean and avoids duplicated filter logic.
- Planning architecture and edge cases in `TASK13_PLAN.md` before coding reduces rework when combining multiple filters and validation states.
- Inspecting actual Git diffs catches real polish issues (such as unused `React` imports and missing `:focus-visible` outlines) that generated code can leave behind.

---

## 17. AI Agent Usage

Built inside VS Code with the **Antigravity AI coding agent**, following a structured phase-by-phase workflow (planning, scaffolding, component implementation, Vitest testing, diff review, and documentation). Every generated file was verified against actual test runs, production builds, and `git diff` inspection. Full details are documented in [TASK13_AI_USAGE.md](file:///c:/Users/ADMIN/Documents/Task13_Agentic_Feature/TASK13_AI_USAGE.md).

---

## 18. Future Improvements

- Add multi-select category tags and URL query-string syncing (`?category=...&sort=...`) so filtered views are shareable.
- Add keyboard Escape handling to close the mobile filter drawer.
- Run Playwright or live Chrome DevTools visual regression checks once browser debugging is enabled.
