import React from 'react';
import styles from './CategoryFilter.module.css';

export default function CategoryFilter({ value, onChange, categories, ariaLabel }) {
  return (
    <label className={styles.selectLabel}>
      <span className={styles.selectLabelText}>
        Category
      </span>
      <select
        id="category-select"
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.select}
      >
        {categories.map((category) => (
          <option key={category.value} value={category.value}>
            {category.label}
          </option>
        ))}
      </select>
    </label>
  );
}
