/**
 * Dynamic product-name search input with clear control and mobile filter drawer toggle.
 */
function SearchBar({
  searchQuery,
  onSearchChange,
  onClearSearch,
  activeFilterCount,
  isMobileFiltersOpen,
  onToggleMobileFilters,
}) {
  return (
    <section className="search-section" aria-label="Product search controls">
      <div className="search-bar-wrapper">
        <label htmlFor="product-search-input" className="visually-hidden">
          Search products by name
        </label>
        <span className="search-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>

        <input
          id="product-search-input"
          type="text"
          className="search-input"
          placeholder="Search products by name (e.g., Headphones, Jacket, Espresso)..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        {searchQuery && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={onClearSearch}
            aria-label="Clear search query"
          >
            Clear
          </button>
        )}
      </div>

      <button
        type="button"
        className="mobile-filter-toggle"
        onClick={onToggleMobileFilters}
        aria-expanded={isMobileFiltersOpen}
        aria-controls="filter-sidebar"
      >
        <span>Filters &amp; Sort</span>
        {activeFilterCount > 0 && (
          <span className="filter-pill-count">{activeFilterCount}</span>
        )}
      </button>
    </section>
  );
}

export default SearchBar;
