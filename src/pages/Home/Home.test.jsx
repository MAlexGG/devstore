import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Home from './Home';
import products from '../../../assets/data.json';

describe('Home - integration', () => {
  describe('Initial state', () => {
    it('shows all products on load', () => {
      render(<Home />);
      expect(screen.getByText('Mechanical keyboard')).toBeInTheDocument();
      expect(screen.getByText('27-inch Monitor')).toBeInTheDocument();
      expect(screen.getByText('Wireless mouse')).toBeInTheDocument();
    });

    it('the search field is empty at start', () => {
      render(<Home />);
      const input = screen.getByLabelText('Search products');
      expect(input.value).toBe('');
    });

    it('the category "All" is selected at start', () => {
      render(<Home />);
      const select = screen.getByLabelText('Category');
      expect(select.value).toBe('All');
    });
  });

  describe('Search by name', () => {
    it('filters products when typing a name', () => {
      render(<Home />);
      const input = screen.getByLabelText('Search products');
      fireEvent.change(input, { target: { value: 'monitor' } });
      expect(screen.getByText('27-inch Monitor')).toBeInTheDocument();
      expect(screen.queryByText('Mechanical keyboard')).not.toBeInTheDocument();
      expect(screen.queryByText('Wireless mouse')).not.toBeInTheDocument();
    });

    it('works with partial matches', () => {
      render(<Home />);
      const input = screen.getByLabelText('Search products');
      fireEvent.change(input, { target: { value: 'key' } });
      expect(screen.getByText('Mechanical keyboard')).toBeInTheDocument();
      expect(screen.getAllByText(/keyboard/i).length).toBe(1);
    });

    it('does not show products that do not match', () => {
      render(<Home />);
      const input = screen.getByLabelText('Search products');
      fireEvent.change(input, { target: { value: 'zzz' } });
      expect(screen.queryByText('Mechanical keyboard')).not.toBeInTheDocument();
      expect(screen.queryByText('27-inch Monitor')).not.toBeInTheDocument();
      expect(screen.queryByText('Wireless mouse')).not.toBeInTheDocument();
    });
  });

  describe('Category filter', () => {
    it('shows only products from the selected category', () => {
      render(<Home />);
      const select = screen.getByLabelText('Category');
      fireEvent.change(select, { target: { value: 'Monitors' } });
      expect(screen.getByText('27-inch Monitor')).toBeInTheDocument();
      expect(screen.queryByText('Mechanical keyboard')).not.toBeInTheDocument();
      expect(screen.queryByText('Wireless mouse')).not.toBeInTheDocument();
    });

    it('returning to "All" removes the category filter', () => {
      render(<Home />);
      const select = screen.getByLabelText('Category');
      fireEvent.change(select, { target: { value: 'Monitors' } });
      expect(screen.queryByText('Mechanical keyboard')).not.toBeInTheDocument();

      fireEvent.change(select, { target: { value: 'All' } });
      expect(screen.getByText('Mechanical keyboard')).toBeInTheDocument();
      expect(screen.getByText('27-inch Monitor')).toBeInTheDocument();
      expect(screen.getByText('Wireless mouse')).toBeInTheDocument();
    });
  });

  describe('Combined filters', () => {
    it('applies both filters using AND logic', () => {
      render(<Home />);
      const input = screen.getByLabelText('Search products');
      const select = screen.getByLabelText('Category');

      fireEvent.change(input, { target: { value: 'keyboard' } });
      fireEvent.change(select, { target: { value: 'Peripherals' } });

      expect(screen.getByText('Mechanical keyboard')).toBeInTheDocument();
      expect(screen.queryByText('Wireless mouse')).not.toBeInTheDocument();
    });

    it('combined filters without matches shows empty state', () => {
      render(<Home />);
      const input = screen.getByLabelText('Search products');
      const select = screen.getByLabelText('Category');

      fireEvent.change(input, { target: { value: 'monitor' } });
      fireEvent.change(select, { target: { value: 'Peripherals' } });

      expect(screen.queryByText('27-inch Monitor')).not.toBeInTheDocument();
      expect(screen.getByText('No products found')).toBeInTheDocument();
    });
  });

  describe('Empty state', () => {
    it('shows "No products found" when there are no matches', () => {
      render(<Home />);
      const input = screen.getByLabelText('Search products');
      fireEvent.change(input, { target: { value: 'zzz' } });
      expect(screen.getByText('No products found')).toBeInTheDocument();
      expect(screen.queryByText('Mechanical keyboard')).not.toBeInTheDocument();
    });

    it('does not show products when the result is an empty array', () => {
      render(<Home />);
      const input = screen.getByLabelText('Search products');
      fireEvent.change(input, { target: { value: 'nonexistent product' } });
      expect(screen.queryByText('Mechanical keyboard')).not.toBeInTheDocument();
      expect(screen.queryByText('27-inch Monitor')).not.toBeInTheDocument();
      expect(screen.queryByText('Wireless mouse')).not.toBeInTheDocument();
    });
  });

  describe('Reactive update', () => {
    it('results change automatically when modifying filters', () => {
      render(<Home />);
      const input = screen.getByLabelText('Search products');

      fireEvent.change(input, { target: { value: 'keyboard' } });
      expect(screen.getByText('Mechanical keyboard')).toBeInTheDocument();
      expect(screen.queryByText('27-inch Monitor')).not.toBeInTheDocument();

      fireEvent.change(input, { target: { value: 'monitor' } });
      expect(screen.getByText('27-inch Monitor')).toBeInTheDocument();
      expect(screen.queryByText('Mechanical keyboard')).not.toBeInTheDocument();
    });

    it('clearing filters returns all products', () => {
      render(<Home />);
      const input = screen.getByLabelText('Search products');
      const select = screen.getByLabelText('Category');

      fireEvent.change(input, { target: { value: 'monitor' } });
      fireEvent.change(select, { target: { value: 'Monitors' } });
      expect(screen.queryByText('Mechanical keyboard')).not.toBeInTheDocument();

      fireEvent.change(input, { target: { value: '' } });
      fireEvent.change(select, { target: { value: 'All' } });
      expect(screen.getByText('Mechanical keyboard')).toBeInTheDocument();
      expect(screen.getByText('27-inch Monitor')).toBeInTheDocument();
      expect(screen.getByText('Wireless mouse')).toBeInTheDocument();
    });
  });

  describe('Basic accessibility', () => {
    it('the "Skip to content" link points to the main content', () => {
      render(<Home />);
      const skipLink = screen.getByText('Skip to content');
      expect(skipLink).toHaveAttribute('href', '#main-content');
    });
  });
});
