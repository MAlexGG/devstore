import { describe, it, expect } from 'vitest';
import { filterProducts } from './filterProducts';

const products = [
  { id: 1, name: 'Mechanical keyboard', category: 'Peripherals', price: 59.99 },
  { id: 2, name: '27-inch Monitor', category: 'Monitors', price: 199.99 },
  { id: 3, name: 'Wireless mouse', category: 'Peripherals', price: 29.99 },
];

describe('filterProducts', () => {
  describe('Base behavior', () => {
    it('returns all products when search and category are empty', () => {
      const result = filterProducts(products, '', '');
      expect(result).toHaveLength(3);
      expect(result).toEqual(products);
    });

    it('does not modify the original products array', () => {
      const originalLength = products.length;
      const originalFirst = products[0].name;
      filterProducts(products, 'keyboard', 'Peripherals');
      expect(products).toHaveLength(originalLength);
      expect(products[0].name).toBe(originalFirst);
    });

    it('returns a new array, not a reference to the original', () => {
      const result = filterProducts(products, '', '');
      expect(result).not.toBe(products);
    });
  });

  describe('Search by name', () => {
    it('filters by name with partial and case-insensitive match', () => {
      const result = filterProducts(products, 'key', '');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Mechanical keyboard');

      const resultUpper = filterProducts(products, 'KEYBOARD', '');
      expect(resultUpper).toHaveLength(1);
      expect(resultUpper[0].name).toBe('Mechanical keyboard');
    });

    it('ignores whitespace around the search text', () => {
      const result = filterProducts(products, '  keyboard  ', '');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Mechanical keyboard');
    });

    it('search with only whitespace is treated as empty and returns all', () => {
      const result = filterProducts(products, '   ', '');
      expect(result).toHaveLength(3);
    });

    it('returns empty array when there are no name matches', () => {
      const result = filterProducts(products, 'zzz', '');
      expect(result).toHaveLength(0);
    });
  });

  describe('Category filtering', () => {
    it('filters by valid category', () => {
      const result = filterProducts(products, '', 'Peripherals');
      expect(result).toHaveLength(2);
      expect(result.every((p) => p.category === 'Peripherals')).toBe(true);
    });

    it('does not filter by category when category is "All"', () => {
      const result = filterProducts(products, '', 'All');
      expect(result).toHaveLength(3);
    });

    it('nonexistent category returns empty array', () => {
      const result = filterProducts(products, '', 'Nonexistent');
      expect(result).toHaveLength(0);
    });

    it('product without defined category is excluded from category filtering', () => {
      const productsWithoutCategory = [
        ...products,
        { id: 4, name: 'Product without category', category: undefined, price: 10 },
      ];
      const result = filterProducts(productsWithoutCategory, '', 'Peripherals');
      expect(result).toHaveLength(2);
      expect(result.every((p) => p.category === 'Peripherals')).toBe(true);
    });
  });

  describe('Combined filters', () => {
    it('applies both filters simultaneously (AND)', () => {
      const result = filterProducts(products, 'keyboard', 'Peripherals');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Mechanical keyboard');

      const resultEmpty = filterProducts(products, 'monitor', 'Peripherals');
      expect(resultEmpty).toHaveLength(0);
    });

    it('combination of filters without matches returns empty array', () => {
      const result = filterProducts(products, 'keyboard', 'Monitors');
      expect(result).toHaveLength(0);
    });

    it('only name active, category "All"', () => {
      const result = filterProducts(products, 'monitor', 'All');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('27-inch Monitor');
    });

    it('only category active, empty search', () => {
      const result = filterProducts(products, '', 'Peripherals');
      expect(result).toHaveLength(2);
    });
  });

  describe('Edge cases of data', () => {
    it('empty products array returns empty array', () => {
      const result = filterProducts([], '', '');
      expect(result).toHaveLength(0);
    });

    it('empty products array with filters returns empty array', () => {
      const result = filterProducts([], 'keyboard', 'Peripherals');
      expect(result).toHaveLength(0);
    });
  });
});
