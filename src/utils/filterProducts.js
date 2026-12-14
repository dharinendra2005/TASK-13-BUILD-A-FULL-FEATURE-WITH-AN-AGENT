/**
 * Pure validation, filtering, sorting, and formatting utilities for products.
 */

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

/**
 * Formats a numeric price as USD currency.
 * @param {number} price
 * @returns {string}
 */
export function formatPrice(price) {
  return usdFormatter.format(price);
}

/**
 * Validates minimum and maximum price filter strings.
 * @param {string} minPrice
 * @param {string} maxPrice
 * @returns {{ isValid: boolean, error: string, parsedMin: number | null, parsedMax: number | null }}
 */
export function validatePriceRange(minPrice, maxPrice) {
  const trimmedMin = String(minPrice ?? '').trim();
  const trimmedMax = String(maxPrice ?? '').trim();

  const parsedMin = trimmedMin === '' ? null : Number(trimmedMin);
  const parsedMax = trimmedMax === '' ? null : Number(trimmedMax);

  if (parsedMin !== null && (!Number.isFinite(parsedMin) || parsedMin < 0)) {
    return {
      isValid: false,
      error: 'Minimum price must be a non-negative number.',
      parsedMin: null,
      parsedMax: null,
    };
  }

  if (parsedMax !== null && (!Number.isFinite(parsedMax) || parsedMax < 0)) {
    return {
      isValid: false,
      error: 'Maximum price must be a non-negative number.',
      parsedMin: null,
      parsedMax: null,
    };
  }

  if (parsedMin !== null && parsedMax !== null && parsedMin > parsedMax) {
    return {
      isValid: false,
      error: 'Minimum price cannot be greater than maximum price.',
      parsedMin,
      parsedMax,
    };
  }

  return {
    isValid: true,
    error: '',
    parsedMin,
    parsedMax,
  };
}

/**
 * Filters and sorts a product list based on search query, category, price range, and sort order.
 * @param {Array} products
 * @param {object} criteria
 * @returns {{ items: Array, validation: ReturnType<typeof validatePriceRange> }}
 */
export function filterAndSortProducts(
  products,
  {
    searchQuery = '',
    selectedCategory = 'All',
    minPrice = '',
    maxPrice = '',
    sortBy = 'featured',
  } = {}
) {
  const validation = validatePriceRange(minPrice, maxPrice);

  if (!validation.isValid) {
    return { items: [], validation };
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesSearch =
      normalizedQuery === '' ||
      product.name.toLowerCase().includes(normalizedQuery);

    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;

    const matchesMin =
      validation.parsedMin === null || product.price >= validation.parsedMin;

    const matchesMax =
      validation.parsedMax === null || product.price <= validation.parsedMax;

    return matchesSearch && matchesCategory && matchesMin && matchesMax;
  });

  const sorted = [...filtered];

  switch (sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name-desc':
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'featured':
    default:
      break;
  }

  return { items: sorted, validation };
}
