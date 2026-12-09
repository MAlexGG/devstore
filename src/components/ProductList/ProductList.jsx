import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import styles from './ProductList.module.css';

export default function ProductList({ products: productsToShow = [] }) {
  const items = productsToShow;

  return (
    <ul className={styles.list}>
      {items.map((product, index) => (
        <li key={product.id ?? index} className={styles.item}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
