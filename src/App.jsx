import { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import ProductList from './components/ProductList';
import {
  CATEGORIES,
  IS_SAMPLE_DATA,
  SAMPLE_PRODUCTS,
  SORT_OPTIONS,
} from './data/products';
import { filterAndSortProducts } from './utils/filterProducts';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts = { All: SAMPLE_PRODUCTS.length };
    for (const product of SAMPLE_PRODUCTS) {
      counts[product.category] = (counts[product.category] || 0) + 1;
    }
    return counts;
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim() !== '') count += 1;
    if (selectedCategory !== 'All') count += 1;
    if (minPrice.trim() !== '') count += 1;
    if (maxPrice.trim() !== '') count += 1;
    if (sortBy !== 'featured') count += 1;
    return count;
  }, [searchQuery, selectedCategory, minPrice, maxPrice, sortBy]);

  const hasActiveFilters = activeFilterCount > 0;

  const { items: filteredProducts, validation } = useMemo(
    () =>
      filterAndSortProducts(SAMPLE_PRODUCTS, {
        searchQuery,
        selectedCategory,
        minPrice,
        maxPrice,
        sortBy,
      }),
    [searchQuery, selectedCategory, minPrice, maxPrice, sortBy]
  );

  const handleClearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('featured');
  };

  return (
    <div className="app-shell">
      <Navbar
        totalProducts={SAMPLE_PRODUCTS.length}
        isSampleData={IS_SAMPLE_DATA}
      />

      <main className="main-content container">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onClearSearch={() => setSearchQuery('')}
          activeFilterCount={activeFilterCount}
          isMobileFiltersOpen={isMobileFiltersOpen}
          onToggleMobileFilters={() => setIsMobileFiltersOpen((prev) => !prev)}
        />

        <div className="catalog-layout">
          <FilterPanel
            categories={CATEGORIES}
            categoryCounts={categoryCounts}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onMinPriceChange={setMinPrice}
            onMaxPriceChange={setMaxPrice}
            priceError={validation.error}
            sortBy={sortBy}
            sortOptions={SORT_OPTIONS}
            onSortChange={setSortBy}
            onClearAllFilters={handleClearAllFilters}
            hasActiveFilters={hasActiveFilters}
            isMobileOpen={isMobileFiltersOpen}
          />

          <ProductList
            products={filteredProducts}
            totalCount={SAMPLE_PRODUCTS.length}
            priceError={validation.error}
            hasActiveFilters={hasActiveFilters}
            onClearAllFilters={handleClearAllFilters}
          />
        </div>
      </main>

      <footer className="app-footer">
        <div className="container footer-inner">
          <p>
            <strong>PRODUCT SEARCH AND FILTERING WEB APPLICATION</strong> &middot; Internship Task 13
          </p>
          <p className="footer-note">
            Displaying local sample product data for demonstration only. No external API connected.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
