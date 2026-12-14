import ProductCard from './ProductCard';

/**
 * Renders the filtered product grid, active results summary, validation state,
 * or clear empty-state messaging when no products match.
 */
function ProductList({
  products,
  totalCount,
  priceError,
  hasActiveFilters,
  onClearAllFilters,
}) {
  return (
    <section className="product-list-section" aria-label="Product results">
      <div className="results-toolbar">
        <p className="results-summary" aria-live="polite">
          Showing <strong>{products.length}</strong> of <strong>{totalCount}</strong> sample products
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            className="toolbar-reset-link"
            onClick={onClearAllFilters}
          >
            Reset filters
          </button>
        )}
      </div>

      {priceError ? (
        <div className="empty-state empty-state-error" role="status">
          <h3>Invalid Price Range</h3>
          <p>{priceError} Adjust your price inputs or clear filters to view products.</p>
          <button
            type="button"
            className="empty-reset-btn"
            onClick={onClearAllFilters}
          >
            Clear All Filters
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state" role="status">
          <div className="empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.75">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </div>
          <h3>No products found</h3>
          <p>
            No sample products matched your current search or filter criteria. Try adjusting
            your keywords, category, or price range.
          </p>
          <button
            type="button"
            className="empty-reset-btn"
            onClick={onClearAllFilters}
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;
