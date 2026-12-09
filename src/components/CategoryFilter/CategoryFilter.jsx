import React from 'react';
import styles from './CategoryFilter.module.css';

export default function CategoryFilter({ value, onChange, categories }) {
  return (
    <div className={styles.wrapper}>
      <label htmlFor="category-select" className={styles.label}>
        Categoría
      </label>
      <select
        id="category-select"
        className={styles.select}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="Todas">Todas</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}
