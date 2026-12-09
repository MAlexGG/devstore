import React from 'react';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  return (
    <article className={styles.card} aria-label={`Producto: ${product.name}`}>
      <h3 className={styles.title}>{product.name}</h3>
      <p className={styles.category}>{product.category}</p>
      <p className={styles.price}>${(Number.isFinite(product.price) ? product.price : 0).toFixed(2)}</p>
    </article>
  );
}
