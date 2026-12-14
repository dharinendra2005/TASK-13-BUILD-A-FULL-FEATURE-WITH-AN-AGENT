import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { SAMPLE_PRODUCTS } from '../data/products';

describe('Product Search and Filtering Web Application', () => {
  it('displays all sample products initially with transparent sample-data labeling', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /PRODUCT SEARCH AND FILTERING WEB APPLICATION/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/Sample Data \(Local\)/i)).toBeInTheDocument();

    const cards = screen.getAllByTestId('product-card');
    expect(cards).toHaveLength(SAMPLE_PRODUCTS.length);
    expect(screen.getByText(/Showing/i)).toHaveTextContent(
      `Showing ${SAMPLE_PRODUCTS.length} of ${SAMPLE_PRODUCTS.length} sample products`
    );
  });

  it('verifies every product references an existing local image asset and renders img alt text', () => {
    render(<App />);

    for (const product of SAMPLE_PRODUCTS) {
      const relativeAssetPath = product.image.replace(/^\//, '');
      const fullPath = path.resolve(process.cwd(), 'public', relativeAssetPath);
      expect(fs.existsSync(fullPath)).toBe(true);

      const img = screen.getByAltText(product.imageAlt);
      expect(img).toHaveAttribute('src', product.image);
    }
  });

  it('filters products dynamically by product name search, supports search Clear button, and shows empty state when none match', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByLabelText(/Search products by name/i);
    await user.type(searchInput, 'headphones');

    const cards = screen.getAllByTestId('product-card');
    expect(cards).toHaveLength(1);
    expect(within(cards[0]).getByText('Aurora Wireless Headphones')).toBeInTheDocument();

    const clearSearchBtn = screen.getByRole('button', { name: /Clear search query/i });
    await user.click(clearSearchBtn);
    expect(searchInput).toHaveValue('');
    expect(screen.getAllByTestId('product-card')).toHaveLength(SAMPLE_PRODUCTS.length);

    await user.type(searchInput, 'NonExistentProductXYZ');

    expect(screen.queryAllByTestId('product-card')).toHaveLength(0);
    expect(screen.getByRole('heading', { name: /No products found/i })).toBeInTheDocument();
  });

  it('filters products by category', async () => {
    const user = userEvent.setup();
    render(<App />);

    const categoryGroup = screen.getByRole('group', { name: /Filter by category/i });
    await user.click(within(categoryGroup).getByRole('button', { name: /Electronics/i }));

    const cards = screen.getAllByTestId('product-card');
    expect(cards).toHaveLength(3);
    for (const card of cards) {
      expect(within(card).getByText('Electronics')).toBeInTheDocument();
    }

    await user.click(within(categoryGroup).getByRole('button', { name: /Fashion/i }));
    expect(screen.getAllByTestId('product-card')).toHaveLength(3);

    await user.click(within(categoryGroup).getByRole('button', { name: /Accessories/i }));
    expect(screen.getAllByTestId('product-card')).toHaveLength(3);

    await user.click(within(categoryGroup).getByRole('button', { name: /Home Appliances/i }));
    const applianceCards = screen.getAllByTestId('product-card');
    expect(applianceCards).toHaveLength(3);
    expect(screen.getByText('BaristaPro Espresso Maker')).toBeInTheDocument();
  });

  it('filters by minimum price, maximum price, and validates invalid ranges', async () => {
    const user = userEvent.setup();
    render(<App />);

    const minInput = screen.getByLabelText(/Min Price/i);
    const maxInput = screen.getByLabelText(/Max Price/i);

    await user.type(minInput, '100');
    await user.type(maxInput, '170');

    const cards = screen.getAllByTestId('product-card');
    expect(cards).toHaveLength(4);

    // Trigger invalid range: min > max
    await user.clear(minInput);
    await user.type(minInput, '250');

    expect(screen.getByRole('alert')).toHaveTextContent(
      /Minimum price cannot be greater than maximum price/i
    );
    expect(screen.queryAllByTestId('product-card')).toHaveLength(0);

    // Trigger negative min price validation
    await user.clear(minInput);
    await user.type(minInput, '-10');
    expect(screen.getByRole('alert')).toHaveTextContent(
      /Minimum price must be a non-negative number/i
    );

    // Trigger negative max price validation
    await user.clear(minInput);
    await user.clear(maxInput);
    await user.type(maxInput, '-5');
    expect(screen.getByRole('alert')).toHaveTextContent(
      /Maximum price must be a non-negative number/i
    );
  });

  it('supports combined search, category, and price filters', async () => {
    const user = userEvent.setup();
    render(<App />);

    const categoryGroup = screen.getByRole('group', { name: /Filter by category/i });
    await user.click(within(categoryGroup).getByRole('button', { name: /Accessories/i }));

    const maxInput = screen.getByLabelText(/Max Price/i);
    await user.type(maxInput, '60');

    const searchInput = screen.getByLabelText(/Search products by name/i);
    await user.type(searchInput, 'Wallet');

    const cards = screen.getAllByTestId('product-card');
    expect(cards).toHaveLength(1);
    expect(within(cards[0]).getByText('Minimalist RFID Wallet')).toBeInTheDocument();
  });

  it('sorts products by price low-to-high, high-to-low, name A-Z, and name Z-A', async () => {
    const user = userEvent.setup();
    render(<App />);

    const sortSelect = screen.getByLabelText(/Sort By/i);

    await user.selectOptions(sortSelect, 'price-asc');
    let names = screen
      .getAllByTestId('product-card')
      .map((card) => within(card).getByRole('heading', { level: 3 }).textContent);
    expect(names[0]).toBe('Minimalist RFID Wallet');
    expect(names[names.length - 1]).toBe('BaristaPro Espresso Maker');

    await user.selectOptions(sortSelect, 'price-desc');
    names = screen
      .getAllByTestId('product-card')
      .map((card) => within(card).getByRole('heading', { level: 3 }).textContent);
    expect(names[0]).toBe('BaristaPro Espresso Maker');
    expect(names[names.length - 1]).toBe('Minimalist RFID Wallet');

    await user.selectOptions(sortSelect, 'name-asc');
    names = screen
      .getAllByTestId('product-card')
      .map((card) => within(card).getByRole('heading', { level: 3 }).textContent);
    expect(names[0]).toBe('Aurora Wireless Headphones');
    expect(names[names.length - 1]).toBe('Voyager Leather Backpack');

    await user.selectOptions(sortSelect, 'name-desc');
    names = screen
      .getAllByTestId('product-card')
      .map((card) => within(card).getByRole('heading', { level: 3 }).textContent);
    expect(names[0]).toBe('Voyager Leather Backpack');
    expect(names[names.length - 1]).toBe('Aurora Wireless Headphones');
  });

  it('resets search, category, min/max price, and sorting when Clear All Filters is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByLabelText(/Search products by name/i);
    const minInput = screen.getByLabelText(/Min Price/i);
    const maxInput = screen.getByLabelText(/Max Price/i);
    const sortSelect = screen.getByLabelText(/Sort By/i);
    const categoryGroup = screen.getByRole('group', { name: /Filter by category/i });

    await user.type(searchInput, 'Aurora');
    await user.click(within(categoryGroup).getByRole('button', { name: /Electronics/i }));
    await user.type(minInput, '100');
    await user.type(maxInput, '200');
    await user.selectOptions(sortSelect, 'price-desc');

    expect(screen.getAllByTestId('product-card')).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: /Clear All Filters/i }));

    expect(searchInput).toHaveValue('');
    expect(minInput).toHaveValue(null);
    expect(maxInput).toHaveValue(null);
    expect(sortSelect).toHaveValue('featured');
    expect(
      within(categoryGroup).getByRole('button', { name: /^All/i })
    ).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByTestId('product-card')).toHaveLength(SAMPLE_PRODUCTS.length);
  });

  it('toggles mobile filter drawer state and defines responsive CSS breakpoints', async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggleBtn = screen.getByRole('button', { name: /Filters & Sort/i });
    const sidebar = document.getElementById('filter-sidebar');

    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
    expect(sidebar).not.toHaveClass('is-open');

    await user.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
    expect(sidebar).toHaveClass('is-open');

    const css = fs.readFileSync(path.resolve(process.cwd(), 'src/App.css'), 'utf8');
    expect(css).toContain('@media (max-width: 960px)');
    expect(css).toContain('@media (max-width: 768px)');
    expect(css).toContain('@media (max-width: 480px)');
  });
});
