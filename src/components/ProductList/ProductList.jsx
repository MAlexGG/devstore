import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import styles from './ProductList.module.css';

export default function ProductList({ products: productsToShow = [] }) {
  return (
    <ul className={styles.list}>
      {productsToShow.map((item) => (
        <li key={item.id} className={styles.item}>
          <ProductCard item={item} />
        </li>
      ))}
    </ul>
  );
}
