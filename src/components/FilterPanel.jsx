/**
 * Sidebar filter panel providing category selection, validated price range inputs,
 * sorting options, and a Clear All Filters button.
 */
function FilterPanel({
  categories,
  categoryCounts,
  selectedCategory,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  priceError,
  sortBy,
  sortOptions,
  onSortChange,
  onClearAllFilters,
  hasActiveFilters,
  isMobileOpen,
}) {
  return (
    <aside
      id="filter-sidebar"
      className={`filter-panel ${isMobileOpen ? 'is-open' : ''}`}
      aria-label="Product filters and sorting"
    >
      <div className="filter-panel-header">
        <h2 className="filter-panel-title">Filters &amp; Sort</h2>
        <button
          type="button"
          className={`clear-all-btn ${hasActiveFilters ? 'is-active' : ''}`}
          onClick={onClearAllFilters}
        >
          Clear All Filters
        </button>
      </div>

      <div className="filter-group">
        <h3 className="filter-group-label">Category</h3>
        <div className="category-list" role="group" aria-label="Filter by category">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            const count = categoryCounts[category] ?? 0;

            return (
              <button
                key={category}
                type="button"
                className={`category-btn ${isSelected ? 'is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => onCategoryChange(category)}
              >
                <span>{category}</span>
                <span className="category-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="filter-group">
        <h3 className="filter-group-label">Price Range (USD)</h3>
        <div className="price-inputs-grid">
          <div className="input-field">
            <label htmlFor="min-price-input" className="field-label">
              Min Price ($)
            </label>
            <input
              id="min-price-input"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              className={`price-input ${priceError ? 'has-error' : ''}`}
              placeholder="0"
              value={minPrice}
              onChange={(e) => onMinPriceChange(e.target.value)}
            />
          </div>

          <div className="input-field">
            <label htmlFor="max-price-input" className="field-label">
              Max Price ($)
            </label>
            <input
              id="max-price-input"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              className={`price-input ${priceError ? 'has-error' : ''}`}
              placeholder="Any"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(e.target.value)}
            />
          </div>
        </div>

        {priceError && (
          <p className="price-error-alert" role="alert">
            {priceError}
          </p>
        )}
      </div>

      <div className="filter-group">
        <label htmlFor="sort-select" className="filter-group-label">
          Sort By
        </label>
        <select
          id="sort-select"
          className="sort-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}

export default FilterPanel;
