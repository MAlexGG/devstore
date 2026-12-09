import { describe, it, expect } from 'vitest';
import { filterProducts } from './filterProducts';

const products = [
  { id: 1, name: 'Teclado mecánico', category: 'Periféricos', price: 59.99 },
  { id: 2, name: 'Monitor 27 pulgadas', category: 'Monitores', price: 199.99 },
  { id: 3, name: 'Ratón inalámbrico', category: 'Periféricos', price: 29.99 },
];

describe('filterProducts', () => {
  describe('Comportamiento base', () => {
    it('devuelve todos los productos cuando search y category están vacíos', () => {
      const result = filterProducts(products, '', '');
      expect(result).toHaveLength(3);
      expect(result).toEqual(products);
    });

    it('no modifica el array original de productos', () => {
      const originalLength = products.length;
      const originalFirst = products[0].name;
      filterProducts(products, 'teclado', 'Periféricos');
      expect(products).toHaveLength(originalLength);
      expect(products[0].name).toBe(originalFirst);
    });

    it('devuelve un nuevo array, no una referencia al original', () => {
      const result = filterProducts(products, '', '');
      expect(result).not.toBe(products);
    });
  });

  describe('Búsqueda por nombre', () => {
    it('filtra por nombre con coincidencia parcial y case-insensitive', () => {
      const result = filterProducts(products, 'tecl', '');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Teclado mecánico');

      const resultUpper = filterProducts(products, 'TECLADO', '');
      expect(resultUpper).toHaveLength(1);
      expect(resultUpper[0].name).toBe('Teclado mecánico');
    });

    it('ignora espacios en blanco alrededor del texto de búsqueda', () => {
      const result = filterProducts(products, '  teclado  ', '');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Teclado mecánico');
    });

    it('búsqueda con solo espacios se trata como vacía y devuelve todos', () => {
      const result = filterProducts(products, '   ', '');
      expect(result).toHaveLength(3);
    });

    it('devuelve array vacío cuando no hay coincidencias por nombre', () => {
      const result = filterProducts(products, 'zzz', '');
      expect(result).toHaveLength(0);
    });
  });

  describe('Filtrado por categoría', () => {
    it('filtra por categoría válida', () => {
      const result = filterProducts(products, '', 'Periféricos');
      expect(result).toHaveLength(2);
      expect(result.every((p) => p.category === 'Periféricos')).toBe(true);
    });

    it('no filtra por categoría cuando category es "Todas"', () => {
      const result = filterProducts(products, '', 'Todas');
      expect(result).toHaveLength(3);
    });

    it('categoría inexistente devuelve array vacío', () => {
      const result = filterProducts(products, '', 'Inexistente');
      expect(result).toHaveLength(0);
    });

    it('producto sin categoría definida se excluye del filtrado por categoría', () => {
      const productsSinCategoria = [
        ...products,
        { id: 4, name: 'Producto sin categoría', category: undefined, price: 10 },
      ];
      const result = filterProducts(productsSinCategoria, '', 'Periféricos');
      expect(result).toHaveLength(2);
      expect(result.every((p) => p.category === 'Periféricos')).toBe(true);
    });
  });

  describe('Filtros combinados', () => {
    it('aplica ambos filtros simultáneamente (AND)', () => {
      const result = filterProducts(products, 'teclado', 'Periféricos');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Teclado mecánico');

      const resultEmpty = filterProducts(products, 'monitor', 'Periféricos');
      expect(resultEmpty).toHaveLength(0);
    });

    it('combinación de filtros sin coincidencias devuelve array vacío', () => {
      const result = filterProducts(products, 'teclado', 'Monitores');
      expect(result).toHaveLength(0);
    });

    it('solo nombre activo, categoría "Todas"', () => {
      const result = filterProducts(products, 'monitor', 'Todas');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Monitor 27 pulgadas');
    });

    it('solo categoría activa, búsqueda vacía', () => {
      const result = filterProducts(products, '', 'Periféricos');
      expect(result).toHaveLength(2);
    });
  });

  describe('Casos límite de datos', () => {
    it('array de productos vacío devuelve array vacío', () => {
      const result = filterProducts([], '', '');
      expect(result).toHaveLength(0);
    });

    it('array de productos vacío con filtros devuelve array vacío', () => {
      const result = filterProducts([], 'teclado', 'Periféricos');
      expect(result).toHaveLength(0);
    });
  });
});
