import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';
import products from '../../assets/data.json';

const renderWithRouter = (component) =>
  render(<MemoryRouter>{component}</MemoryRouter>);

describe('Home - integration', () => {
  describe('Initial state', () => {
    it('shows all products on load', () => {
      renderWithRouter(<Home />);
      expect(screen.getByText('Oak Dining Chair')).toBeInTheDocument();
      expect(screen.getByText('Olive Wool Trench Coat')).toBeInTheDocument();
      expect(screen.getByText('Moss Stoneware Vase')).toBeInTheDocument();
    });

    it('the search field is empty at start', () => {
      renderWithRouter(<Home />);
      const input = screen.getByLabelText('Search products by name');
      expect(input.value).toBe('');
    });

    it('the category "All" is selected at start', () => {
      renderWithRouter(<Home />);
      const select = screen.getByLabelText('Category');
      expect(select.value).toBe('all');
    });
  });

  describe('Search by name', () => {
    it('filters products when typing a name', () => {
      renderWithRouter(<Home />);
      const input = screen.getByLabelText('Search products by name');
      fireEvent.change(input, { target: { value: 'chair' } });
      expect(screen.getByText('Oak Dining Chair')).toBeInTheDocument();
      expect(screen.queryByText('Olive Wool Trench Coat')).not.toBeInTheDocument();
      expect(screen.queryByText('Moss Stoneware Vase')).not.toBeInTheDocument();
    });

    it('works with partial matches', () => {
      renderWithRouter(<Home />);
      const input = screen.getByLabelText('Search products by name');
      fireEvent.change(input, { target: { value: 'oak' } });
      expect(screen.getByText('Oak Dining Chair')).toBeInTheDocument();
      expect(screen.queryByText('Olive Wool Trench Coat')).not.toBeInTheDocument();
    });

    it('does not show products that do not match', () => {
      renderWithRouter(<Home />);
      const input = screen.getByLabelText('Search products by name');
      fireEvent.change(input, { target: { value: 'zzz' } });
      expect(screen.queryByText('Oak Dining Chair')).not.toBeInTheDocument();
      expect(screen.queryByText('Olive Wool Trench Coat')).not.toBeInTheDocument();
      expect(screen.queryByText('Moss Stoneware Vase')).not.toBeInTheDocument();
    });
  });

  describe('Category filter', () => {
    it('shows only products from the selected category', () => {
      renderWithRouter(<Home />);
      const select = screen.getByLabelText('Category');
      fireEvent.change(select, { target: { value: 'Furniture' } });
      expect(screen.getByText('Oak Dining Chair')).toBeInTheDocument();
      expect(screen.queryByText('Olive Wool Trench Coat')).not.toBeInTheDocument();
      expect(screen.queryByText('Moss Stoneware Vase')).not.toBeInTheDocument();
    });

    it('returning to "All" removes the category filter', () => {
      renderWithRouter(<Home />);
      const select = screen.getByLabelText('Category');
      fireEvent.change(select, { target: { value: 'Lighting' } });
      expect(screen.queryByText('Oak Dining Chair')).not.toBeInTheDocument();

      fireEvent.change(select, { target: { value: 'all' } });
      expect(screen.getByText('Oak Dining Chair')).toBeInTheDocument();
      expect(screen.getByText('Olive Wool Trench Coat')).toBeInTheDocument();
      expect(screen.getByText('Moss Stoneware Vase')).toBeInTheDocument();
    });
  });

  describe('Combined filters', () => {
    it('applies both filters using AND logic', () => {
      renderWithRouter(<Home />);
      const input = screen.getByLabelText('Search products by name');
      const select = screen.getByLabelText('Category');

      fireEvent.change(input, { target: { value: 'desk' } });
      fireEvent.change(select, { target: { value: 'Furniture' } });

      expect(screen.getByText('Walnut Writing Desk')).toBeInTheDocument();
      expect(screen.queryByText('Oak Dining Chair')).not.toBeInTheDocument();
    });

    it('combined filters without matches shows empty state', () => {
      renderWithRouter(<Home />);
      const input = screen.getByLabelText('Search products by name');
      const select = screen.getByLabelText('Category');

      fireEvent.change(input, { target: { value: 'monitor' } });
      fireEvent.change(select, { target: { value: 'Lighting' } });

      expect(screen.queryByText('Brass & Enamel Desk Lamp')).not.toBeInTheDocument();
      expect(screen.getByText('No matching items found')).toBeInTheDocument();
    });
  });

  describe('Empty state', () => {
    it('shows "No products found" when there are no matches', () => {
      renderWithRouter(<Home />);
      const input = screen.getByLabelText('Search products by name');
      fireEvent.change(input, { target: { value: 'zzz' } });
      expect(screen.getByText('No matching items found')).toBeInTheDocument();
      expect(screen.queryByText('Oak Dining Chair')).not.toBeInTheDocument();
    });

    it('does not show products when the result is an empty array', () => {
      renderWithRouter(<Home />);
      const input = screen.getByLabelText('Search products by name');
      fireEvent.change(input, { target: { value: 'nonexistent product' } });
      expect(screen.queryByText('Oak Dining Chair')).not.toBeInTheDocument();
      expect(screen.queryByText('Olive Wool Trench Coat')).not.toBeInTheDocument();
      expect(screen.queryByText('Moss Stoneware Vase')).not.toBeInTheDocument();
    });
  });

  describe('Reactive update', () => {
    it('results change automatically when modifying filters', () => {
      renderWithRouter(<Home />);
      const input = screen.getByLabelText('Search products by name');

      fireEvent.change(input, { target: { value: 'desk' } });
      expect(screen.getByText('Walnut Writing Desk')).toBeInTheDocument();
      expect(screen.queryByText('Oak Dining Chair')).not.toBeInTheDocument();

      fireEvent.change(input, { target: { value: 'chair' } });
      expect(screen.getByText('Oak Dining Chair')).toBeInTheDocument();
      expect(screen.queryByText('Walnut Writing Desk')).not.toBeInTheDocument();
    });

    it('clearing filters returns all products', () => {
      renderWithRouter(<Home />);
      const input = screen.getByLabelText('Search products by name');
      const select = screen.getByLabelText('Category');

      fireEvent.change(input, { target: { value: 'chair' } });
      fireEvent.change(select, { target: { value: 'Furniture' } });
      expect(screen.queryByText('Oak Dining Chair')).toBeInTheDocument();

      fireEvent.change(input, { target: { value: '' } });
      fireEvent.change(select, { target: { value: 'all' } });
      expect(screen.getByText('Oak Dining Chair')).toBeInTheDocument();
      expect(screen.getByText('Olive Wool Trench Coat')).toBeInTheDocument();
      expect(screen.getByText('Moss Stoneware Vase')).toBeInTheDocument();
    });
  });

  describe('Basic accessibility', () => {
    it('the "Skip to content" link points to the main content', () => {
      renderWithRouter(<Home />);
      const skipLink = screen.getByText('Skip to catalog');
      expect(skipLink).toHaveAttribute('href', '#main-content');
    });
  });

  describe('Product data integrity', () => {
    it('all products have a title, category, price, image, and alt', () => {
      products.forEach((product) => {
        expect(product.title).toBeDefined();
        expect(product.category).toBeDefined();
        expect(product.price).toBeDefined();
        expect(product.image).toBeDefined();
        expect(product.alt).toBeDefined();
      });
    });

    it('all product images use local paths', () => {
      products.forEach((product) => {
        expect(product.image).toMatch(/^\/images\/products\//);
      });
    });
  });
});
