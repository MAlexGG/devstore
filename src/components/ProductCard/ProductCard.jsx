import React from 'react';
import styles from './ProductCard.module.css';

export default function ProductCard({ item }) {
  return (
    <a
      href="#"
      aria-label={`View ${item.title}`}
      className={styles.card}
    >
      <div className={styles.imageWrapper}>
        <img
          src={item.image}
          alt={item.alt}
          className={styles.productImage}
        />
      </div>
      <div className={styles.cardContent}>
        <div className={styles.cardHeader}>
          <span className={styles.categoryPill}>{item.category}</span>
          <h3 className={styles.cardTitle}>{item.title}</h3>
        </div>
        <p className={styles.cardPrice}>{item.price}</p>
      </div>
    </a>
  );
}
